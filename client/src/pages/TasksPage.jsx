import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit3, Trash2, ArrowUpDown, Search } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { useDebounce } from '@/hooks/useDebounce';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import FilterBar from '@/components/dashboard/FilterBar';
import SortMenu from '@/components/dashboard/SortMenu';
import TaskFormModal from '@/components/modals/TaskFormModal';
import TaskDetailModal from '@/components/modals/TaskDetailModal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import EmptyState from '@/components/common/EmptyState';
import SkeletonCard from '@/components/ui/SkeletonCard';
import { formatDateShort, isOverdue, truncate } from '@/utils/helpers';

const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } } };

const TasksPage = () => {
  const {
    tasks, loading, filters, sort, search,
    fetchTasks, createTask, updateTask, deleteTask,
    setFilter, setSort, setSearch, resetFilters,
  } = useTaskContext();

  const [localSearch, setLocalSearch] = useState('');
  const debouncedSearch = useDebounce(localSearch, 400);
  const [createOpen, setCreateOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [detailTask, setDetailTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchTasks({ search: debouncedSearch });
    setSearch(debouncedSearch);
  }, [debouncedSearch, filters.status, filters.priority, sort]);

  const handleCreate = async (data) => {
    await createTask(data);
    fetchTasks({ search: debouncedSearch });
  };

  const handleUpdate = async (data) => {
    if (!editTask) return;
    await updateTask(editTask._id, data);
    fetchTasks({ search: debouncedSearch });
    setEditTask(null);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteTask(deleteTarget._id);
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="px-6 py-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        variants={fadeUp} initial="hidden" animate="show"
        className="flex items-center justify-between mb-7"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-primary)' }}>All Tasks</h1>
          <p className="text-[13px]" style={{ color: 'var(--text-tertiary)' }}>
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)} leftIcon={<Plus size={15} />}>
          New task
        </Button>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        variants={fadeUp} initial="hidden" animate="show"
        className="rounded-md mb-5"
        style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}
      >
        <div className="flex items-center gap-2.5 px-4 py-3" style={{ borderBottom: '1px solid var(--border-strong)' }}>
          <div className="relative flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-tertiary)' }} />
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search tasks…"
              className="input-skeuo h-9 pl-9 text-[13px]"
            />
          </div>
          <SortMenu sort={sort} onSort={setSort} />
        </div>
        <div className="px-4 py-3">
          <FilterBar filters={filters} onFilter={setFilter} onReset={() => { resetFilters(); setLocalSearch(''); }} />
        </div>
      </motion.div>

      {/* Table */}
      {loading ? (
        <SkeletonCard count={6} />
      ) : tasks.length === 0 ? (
        <EmptyState
          title="No tasks found"
          description="Try adjusting your filters or create a new task."
          actionLabel="Create task"
          onAction={() => setCreateOpen(true)}
        />
      ) : (
        <motion.div
          variants={fadeUp} initial="hidden" animate="show"
          className="rounded-sm overflow-hidden"
          style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}
        >
          {/* Table header */}
          <div
            className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-bold uppercase tracking-widest bg-brushed-metal"
            style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)', boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.1)' }}
          >
            <div className="col-span-5">Title</div>
            <div className="col-span-2 hidden md:block">Status</div>
            <div className="col-span-2 hidden md:block">Priority</div>
            <div className="col-span-2 hidden lg:block">Due Date</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {/* Rows */}
          <AnimatePresence>
            {tasks.map((task, i) => {
              const overdue = isOverdue(task.dueDate, task.status);
              return (
                <motion.div
                  key={task._id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8, height: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => setDetailTask(task)}
                  className="grid grid-cols-12 gap-4 items-center px-5 py-3.5 cursor-pointer group transition-colors"
                  style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div className="col-span-5 min-w-0">
                    <div
                      className="text-[13px] font-semibold truncate"
                      style={{
                        color: task.status === 'completed' ? 'var(--text-tertiary)' : 'var(--text-primary)',
                        textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                      }}
                    >
                      {truncate(task.title, 60)}
                    </div>
                    {task.description && (
                      <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                        {truncate(task.description, 70)}
                      </div>
                    )}
                  </div>

                  <div className="col-span-2 hidden md:block">
                    <Badge type="status" value={task.status} size="xs" />
                  </div>

                  <div className="col-span-2 hidden md:block">
                    <Badge type="priority" value={task.priority} size="xs" />
                  </div>

                  <div className="col-span-2 hidden lg:block">
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: overdue && task.status !== 'completed' ? '#F87171' : 'var(--text-tertiary)' }}
                    >
                      {task.dueDate ? formatDateShort(task.dueDate) : '—'}
                    </span>
                  </div>

                  <div className="col-span-1 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={(e) => { e.stopPropagation(); setEditTask(task); }}
                      className="flex items-center justify-center w-7 h-7 rounded-lg transition-all"
                      style={{ color: 'var(--text-tertiary)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.color = '#818CF8'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-tertiary)'; }}
                    >
                      <Edit3 size={13} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={(e) => { e.stopPropagation(); setDeleteTarget(task); }}
                      className="flex items-center justify-center w-7 h-7 rounded-lg transition-all"
                      style={{ color: 'var(--text-tertiary)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; e.currentTarget.style.color = '#F87171'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-tertiary)'; }}
                    >
                      <Trash2 size={13} />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Modals */}
      <TaskFormModal isOpen={createOpen} onClose={() => setCreateOpen(false)} onSubmit={handleCreate} />
      <TaskFormModal isOpen={!!editTask} onClose={() => setEditTask(null)} onSubmit={handleUpdate} task={editTask} />
      <TaskDetailModal
        isOpen={!!detailTask}
        onClose={() => setDetailTask(null)}
        task={detailTask}
        onEdit={(t) => { setDetailTask(null); setEditTask(t); }}
        onDelete={(t) => { setDetailTask(null); setDeleteTarget(t); }}
      />
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        taskTitle={deleteTarget?.title}
        loading={deleteLoading}
      />
    </div>
  );
};

export default TasksPage;

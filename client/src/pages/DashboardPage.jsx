import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ClipboardList, Clock, CheckCircle2, Circle, Search, SlidersHorizontal } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { useDebounce } from '@/hooks/useDebounce';
import StatCard from '@/components/dashboard/StatCard';
import TaskList from '@/components/dashboard/TaskList';
import FilterBar from '@/components/dashboard/FilterBar';
import SortMenu from '@/components/dashboard/SortMenu';
import TaskFormModal from '@/components/modals/TaskFormModal';
import TaskDetailModal from '@/components/modals/TaskDetailModal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import SkeletonStats from '@/components/ui/SkeletonStats';
import Button from '@/components/common/Button';

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } },
};

const DashboardPage = () => {
  const {
    tasks, stats, loading, statsLoading,
    filters, sort, search,
    fetchTasks, fetchStats,
    createTask, updateTask, deleteTask,
    setFilter, setSort, setSearch,
    resetFilters,
  } = useTaskContext();

  const [localSearch, setLocalSearch] = useState(search || '');
  const debouncedSearch = useDebounce(localSearch, 400);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [detailTask, setDetailTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  useEffect(() => {
    fetchTasks({ search: debouncedSearch });
    setSearch(debouncedSearch);
  }, [debouncedSearch, filters.status, filters.priority, filters.dueDateFrom, filters.dueDateTo, sort]);

  useEffect(() => { fetchStats(); }, []);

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
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteTask(deleteTarget._id);
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (id, data) => {
    await updateTask(id, data);
  };

  const statCards = [
    { label: 'Total Tasks', value: stats.total || 0, icon: ClipboardList, color: 'indigo' },
    { label: 'Pending', value: stats.pending || 0, icon: Circle, color: 'cyan' },
    { label: 'In Progress', value: stats.inProgress || 0, icon: Clock, color: 'violet' },
    { label: 'Completed', value: stats.completed || 0, icon: CheckCircle2, color: 'emerald' },
  ];

  const hasActiveFilters = filters.status !== 'all' || filters.priority !== 'all' || filters.dueDateFrom || filters.dueDateTo;

  return (
    <motion.div
      variants={staggerParent}
      initial="hidden"
      animate="show"
      className="px-6 py-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between mb-7">
        <div>
          <h1
            className="text-2xl font-bold tracking-tight mb-1"
            style={{ color: 'var(--text-primary)' }}
          >
            Dashboard
          </h1>
          <p className="text-[13px]" style={{ color: 'var(--text-tertiary)' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            {tasks.length > 0 && (
              <span> · <span style={{ color: 'var(--text-secondary)' }}>{tasks.length} task{tasks.length !== 1 ? 's' : ''}</span></span>
            )}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setCreateOpen(true)}
          leftIcon={<Plus size={15} />}
        >
          New task
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} className="mb-6">
        {statsLoading ? (
          <SkeletonStats />
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {statCards.map((card, i) => (
              <StatCard key={card.label} {...card} index={i} />
            ))}
          </div>
        )}
      </motion.div>

      {/* Toolbar */}
      <motion.div
        variants={fadeUp}
        className="rounded-md mb-6"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        {/* Search row */}
        <div className="flex items-center gap-2.5 px-4 py-3" style={{ borderBottom: filtersExpanded ? '1px solid var(--border)' : 'none' }}>
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-tertiary)' }}
            />
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search tasks…"
              className="input-premium h-8 pl-8 text-[13px]"
              style={{ paddingRight: localSearch ? '2rem' : undefined }}
            />
            <AnimatePresence>
              {localSearch && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs"
                  style={{ color: 'var(--text-tertiary)' }}
                  onClick={() => setLocalSearch('')}
                >
                  ×
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <SortMenu sort={sort} onSort={setSort} />

          {/* Filters toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setFiltersExpanded((p) => !p)}
            className="flex items-center gap-1.5 h-8 px-3 rounded-xl text-[11px] font-semibold transition-all"
            style={{
              color: filtersExpanded || hasActiveFilters ? '#818CF8' : 'var(--text-secondary)',
              background: filtersExpanded || hasActiveFilters ? 'rgba(99,102,241,0.08)' : 'var(--bg-tertiary)',
              border: `1px solid ${filtersExpanded || hasActiveFilters ? 'rgba(99,102,241,0.3)' : 'var(--border)'}`,
            }}
          >
            <SlidersHorizontal size={11} />
            Filters
            {hasActiveFilters && (
              <span
                className="ml-0.5 flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold"
                style={{ background: '#6366F1', color: 'white' }}
              >
                {[filters.status !== 'all', filters.priority !== 'all', !!filters.dueDateFrom, !!filters.dueDateTo].filter(Boolean).length}
              </span>
            )}
          </motion.button>
        </div>

        {/* Filters panel */}
        <AnimatePresence>
          {filtersExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="overflow-hidden"
            >
              <div className="px-4 py-3">
                <FilterBar
                  filters={filters}
                  onFilter={setFilter}
                  onReset={() => { resetFilters(); setLocalSearch(''); }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Task list */}
      <motion.div variants={fadeUp}>
        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={setEditTask}
          onDelete={setDeleteTarget}
          onView={setDetailTask}
          onStatusChange={handleStatusChange}
          searchQuery={debouncedSearch}
          onCreateTask={() => setCreateOpen(true)}
        />
      </motion.div>

      {/* FAB */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 300 }}
        onClick={() => setCreateOpen(true)}
        className="btn-skeuo fixed bottom-7 right-7 h-12 px-5 text-white z-30"
        style={{
          background: 'linear-gradient(180deg, #60A5FA 0%, #3B82F6 100%)',
          border: '1px solid #1D4ED8',
          textShadow: '0 -1px 1px rgba(0,0,0,0.5)',
        }}
      >
        <Plus size={17} />
        Add task
      </motion.button>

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
    </motion.div>
  );
};

export default DashboardPage;

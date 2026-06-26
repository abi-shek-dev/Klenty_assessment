import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TaskCard from './TaskCard';
import SkeletonCard from '@/components/ui/SkeletonCard';
import EmptyState from '@/components/common/EmptyState';

const TaskList = ({ tasks, loading, onEdit, onDelete, onView, onStatusChange, searchQuery, onCreateTask }) => {
  if (loading) return <SkeletonCard count={5} />;

  if (!tasks?.length) {
    return (
      <EmptyState
        title={searchQuery ? 'No results found' : 'No tasks yet'}
        description={
          searchQuery
            ? `Nothing matches "${searchQuery}". Try a different search.`
            : 'Add your first task and start crushing your goals.'
        }
        onAction={!searchQuery ? onCreateTask : undefined}
        showAction={!searchQuery}
        actionLabel="Create task"
      />
    );
  }

  return (
    <motion.div layout className="space-y-2">
      <AnimatePresence mode="popLayout">
        {tasks.map((task, i) => (
          <TaskCard
            key={task._id}
            task={task}
            index={i}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            onStatusChange={onStatusChange}
            searchQuery={searchQuery}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default TaskList;

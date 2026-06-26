import React from 'react';
import { Circle, Clock, CheckCircle2, Calendar, Edit2, Trash2 } from 'lucide-react';
import Badge from '@/components/common/Badge';
import { formatDateRelative, isOverdue, truncate } from '@/utils/helpers';

const STATUS_CYCLE = { pending: 'in-progress', 'in-progress': 'completed', completed: 'pending' };

const TaskCard = ({ task, onEdit, onDelete, onView, onStatusChange, searchQuery, index = 0 }) => {
  const overdue = isOverdue(task.dueDate, task.status);
  const isCompleted = task.status === 'completed';

  const cycleStatus = (e) => {
    e.stopPropagation();
    onStatusChange?.(task._id, { status: STATUS_CYCLE[task.status] });
  };

  const getLedClass = () => {
    if (task.status === 'completed') return 'on green';
    if (task.status === 'in-progress') return 'on amber';
    return 'off';
  };

  return (
    <div
      onClick={() => onView?.(task)}
      className="card-skeuo group relative overflow-hidden cursor-pointer p-4 flex gap-4 transition-transform active:scale-[0.98]"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)',
        backgroundSize: '100% 28px', // Ruled paper effect
        lineHeight: '28px',
      }}
    >
      {/* Red vertical margin line mimicking notebook paper */}
      <div 
        className="absolute left-10 top-0 bottom-0 w-px bg-red-400/50" 
        style={{ boxShadow: '1px 0 0 rgba(255,255,255,0.8)' }}
      />

      {/* Left indicator (LED for status) */}
      <div className="shrink-0 flex flex-col items-center gap-4 relative z-10 w-4">
        <button
          onClick={cycleStatus}
          className={`led-light ${getLedClass()} mt-1.5 transition-all`}
          title="Click to cycle status"
          style={{ width: 16, height: 16 }}
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 min-w-0 pl-3 relative z-10">
        {/* Title */}
        <h3
          className="text-[16px] font-bold truncate"
          style={{
            color: isCompleted ? 'var(--text-tertiary)' : 'var(--text-primary)',
            textDecoration: isCompleted ? 'line-through' : 'none',
            textShadow: 'var(--text-emboss)',
            fontFamily: "'Courier New', Courier, monospace", // Typewriter font for the task
          }}
        >
          {task.title}
        </h3>

        {/* Description */}
        {task.description && (
          <p
            className="text-sm truncate mt-1"
            style={{
              color: 'var(--text-secondary)',
              fontFamily: "'Courier New', Courier, monospace",
            }}
          >
            {task.description}
          </p>
        )}

        {/* Meta Footer */}
        <div className="flex items-center gap-3 mt-4 flex-wrap" style={{ lineHeight: 'normal' }}>
          <Badge type="status" value={task.status} size="sm" />
          <Badge type="priority" value={task.priority} size="sm" />

          {task.dueDate && (
            <div
              className="flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs font-bold"
              style={{
                background: 'var(--surface-recessed)',
                border: '1px solid var(--border-strong)',
                boxShadow: 'var(--shadow-recessed)',
                color: overdue ? '#ef4444' : 'var(--text-secondary)',
                textShadow: 'var(--text-emboss)',
              }}
            >
              <Calendar size={12} style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
              {formatDateRelative(task.dueDate)}
            </div>
          )}
        </div>
      </div>

      {/* Actions (Skeuomorphic buttons) */}
      <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit?.(task); }}
          className="btn-skeuo w-8 h-8 rounded-sm"
          title="Edit"
        >
          <Edit2 size={14} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete?.(task); }}
          className="btn-skeuo w-8 h-8 rounded-sm"
          title="Delete"
          style={{ color: '#ef4444' }}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;

import React from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Calendar, Clock, AlertTriangle } from 'lucide-react';
import Modal from '@/components/common/Modal';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { formatDate, formatDateRelative, isOverdue } from '@/utils/helpers';

const Row = ({ label, children }) => (
  <div className="flex items-start gap-4 py-3" style={{ borderBottom: '1px solid var(--border-strong)', boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.1)' }}>
    <span
      className="text-xs font-bold uppercase tracking-wider w-24 shrink-0 pt-0.5"
      style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}
    >
      {label}
    </span>
    <div className="flex-1 min-w-0">{children}</div>
  </div>
);

const TaskDetailModal = ({ isOpen, onClose, task, onEdit, onDelete }) => {
  if (!task) return null;
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Task Detail" size="md">
      <div className="px-6 pt-5 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          {/* Priority accent */}
          <div className="flex items-center gap-2 mb-4">
            <Badge type="priority" value={task.priority} size="sm" />
            <Badge type="status" value={task.status} size="sm" />
          </div>

          <h2
            className="text-2xl font-bold leading-tight mb-4"
            style={{
              color: task.status === 'completed' ? 'var(--text-tertiary)' : 'var(--text-primary)',
              textDecoration: task.status === 'completed' ? 'line-through' : 'none',
              textShadow: 'var(--text-emboss)',
              fontFamily: "'Courier New', Courier, monospace",
            }}
          >
            {task.title}
          </h2>

          {/* Description */}
          {task.description && (
            <div
              className="rounded-sm p-4 mb-6 text-sm leading-relaxed"
              style={{
                background: 'var(--surface-recessed)',
                border: '1px solid var(--border-strong)',
                boxShadow: 'var(--shadow-recessed)',
                color: 'var(--text-primary)',
                textShadow: 'var(--text-emboss)',
                fontFamily: "'Courier New', Courier, monospace",
              }}
            >
              {task.description}
            </div>
          )}

          {/* Metadata table */}
          <div className="rounded-sm overflow-hidden bg-brushed-metal" style={{ border: '2px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}>
            {task.dueDate && (
              <Row label="Due Date">
                <div
                  className="flex items-center gap-2 text-sm font-bold"
                  style={{ color: overdue && task.status !== 'completed' ? '#ef4444' : 'var(--text-primary)', textShadow: 'var(--text-emboss)' }}
                >
                  <Calendar size={14} style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
                  {formatDate(task.dueDate)}
                  <span className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
                    ({formatDateRelative(task.dueDate)})
                  </span>
                  {overdue && task.status !== 'completed' && (
                    <span
                      className="flex items-center gap-1 text-xs font-bold px-1.5 py-0.5 rounded-sm ml-2"
                      style={{ background: 'var(--surface-recessed)', boxShadow: 'var(--shadow-recessed)', border: '1px solid var(--border-strong)', color: '#ef4444' }}
                    >
                      <AlertTriangle size={12} />
                      Overdue
                    </span>
                  )}
                </div>
              </Row>
            )}

            <Row label="Created">
              <span className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>
                <Clock size={14} style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
                {formatDate(task.createdAt)}
              </span>
            </Row>

            {task.updatedAt !== task.createdAt && (
              <Row label="Updated">
                <span className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>
                  <Clock size={14} style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
                  {formatDate(task.updatedAt)}
                </span>
              </Row>
            )}
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-4 mt-6">
          <Button
            variant="secondary"
            className="flex-1"
            leftIcon={<Edit2 size={14} />}
            onClick={() => { onClose(); onEdit?.(task); }}
          >
            Edit Task
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            leftIcon={<Trash2 size={14} />}
            onClick={() => { onClose(); onDelete?.(task); }}
          >
            Delete Task
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default TaskDetailModal;

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle } from 'lucide-react';
import Modal from '@/components/common/Modal';
import Button from '@/components/common/Button';

const schema = z.object({
  title: z.string().min(2, 'At least 2 characters').max(100, 'Too long (max 100)'),
  description: z.string().max(500, 'Too long (max 500)').optional(),
  status: z.enum(['pending', 'in-progress', 'completed']),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().optional().nullable(),
});

const FieldLabel = ({ children, required }) => (
  <label
    className="block text-xs font-bold uppercase tracking-wider mb-2"
    style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}
  >
    {children}
    {required && <span className="text-red-500 ml-0.5">*</span>}
  </label>
);

const FieldError = ({ message }) =>
  message ? (
    <div className="flex items-center gap-1 mt-1.5 text-[11px] font-bold text-red-600">
      <AlertCircle size={11} />
      <span style={{ textShadow: '0 1px 0 rgba(255,255,255,0.8)' }}>{message}</span>
    </div>
  ) : null;

const STATUS_OPTS = [
  { value: 'pending', label: 'Pending', color: 'blue' },
  { value: 'in-progress', label: 'In Progress', color: 'amber' },
  { value: 'completed', label: 'Completed', color: 'green' },
];

const PRIORITY_OPTS = [
  { value: 'high', label: 'High', color: 'red' },
  { value: 'medium', label: 'Medium', color: 'amber' },
  { value: 'low', label: 'Low', color: 'green' },
];

const TaskFormModal = ({ isOpen, onClose, onSubmit, task }) => {
  const isEdit = Boolean(task);

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { title: '', description: '', status: 'pending', priority: 'medium', dueDate: '' },
  });

  const watchStatus = watch('status');
  const watchPriority = watch('priority');

  useEffect(() => {
    if (isOpen) {
      reset(task ? {
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
      } : { title: '', description: '', status: 'pending', priority: 'medium', dueDate: '' });
    }
  }, [isOpen, task, reset]);

  const onFormSubmit = async (data) => {
    await onSubmit({ ...data, dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : null });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Task' : 'New Task'} size="md">
      <form onSubmit={handleSubmit(onFormSubmit)} noValidate>
        <div className="px-6 pt-5 pb-6 space-y-6">

          {/* Title */}
          <div>
            <FieldLabel required>Title</FieldLabel>
            <input
              {...register('title')}
              autoFocus
              placeholder="What needs to be done?"
              className="input-skeuo"
              style={errors.title ? { borderColor: '#ef4444' } : {}}
            />
            <FieldError message={errors.title?.message} />
          </div>

          {/* Description */}
          <div>
            <FieldLabel>Description</FieldLabel>
            <textarea
              {...register('description')}
              rows={3}
              placeholder="Add details, context, or notes…"
              className="input-skeuo resize-none"
              style={errors.description ? { borderColor: '#ef4444' } : {}}
            />
            <FieldError message={errors.description?.message} />
          </div>

          {/* Status + Priority row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Status */}
            <div>
              <FieldLabel>Status</FieldLabel>
              <div
                className="flex flex-col gap-2 p-2 rounded-sm"
                style={{ background: 'var(--surface-recessed)', boxShadow: 'var(--shadow-recessed)', border: '1px solid var(--border-strong)' }}
              >
                {STATUS_OPTS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-3 px-3 py-2 rounded-sm cursor-pointer select-none transition-all"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border-strong)',
                      boxShadow: watchStatus === opt.value ? 'var(--shadow-btn-active)' : 'var(--shadow-btn)',
                    }}
                  >
                    <input type="radio" value={opt.value} {...register('status')} className="sr-only" />
                    <div className={`led-light ${watchStatus === opt.value ? `on ${opt.color}` : 'off'}`} />
                    <span className="text-xs font-bold uppercase tracking-wide text-shadow-emboss">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div>
              <FieldLabel>Priority</FieldLabel>
              <div
                className="flex flex-col gap-2 p-2 rounded-sm"
                style={{ background: 'var(--surface-recessed)', boxShadow: 'var(--shadow-recessed)', border: '1px solid var(--border-strong)' }}
              >
                {PRIORITY_OPTS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-3 px-3 py-2 rounded-sm cursor-pointer select-none transition-all"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border-strong)',
                      boxShadow: watchPriority === opt.value ? 'var(--shadow-btn-active)' : 'var(--shadow-btn)',
                    }}
                  >
                    <input type="radio" value={opt.value} {...register('priority')} className="sr-only" />
                    <div className={`led-light ${watchPriority === opt.value ? `on ${opt.color}` : 'off'}`} />
                    <span className="text-xs font-bold uppercase tracking-wide text-shadow-emboss">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <FieldLabel>Due Date</FieldLabel>
            <input type="date" {...register('dueDate')} className="input-skeuo" />
            <FieldError message={errors.dueDate?.message} />
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center gap-4 px-6 py-4 bg-brushed-metal"
          style={{ borderTop: '1px solid var(--border-strong)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' }}
        >
          <Button type="button" variant="secondary" className="flex-1" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1" loading={isSubmitting}>
            {isEdit ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskFormModal;

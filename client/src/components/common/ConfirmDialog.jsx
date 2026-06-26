import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Delete Task',
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  loading = false,
  taskTitle,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showClose={false}>
      <div className="p-6">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.05 }}
          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 mx-auto"
          style={{
            background: 'rgba(248, 113, 113, 0.1)',
            border: '1px solid rgba(248, 113, 113, 0.2)',
          }}
        >
          <Trash2 size={20} className="text-red-400" />
        </motion.div>

        {/* Text */}
        <div className="text-center mb-6">
          <h3
            className="text-base font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>

          {taskTitle && (
            <div
              className="inline-block px-3 py-1 rounded-lg text-sm font-medium mb-2"
              style={{
                background: 'rgba(99, 102, 241, 0.08)',
                color: '#818CF8',
                border: '1px solid rgba(99, 102, 241, 0.15)',
              }}
            >
              {taskTitle}
            </div>
          )}

          <p className="text-sm leading-relaxed mt-1" style={{ color: 'var(--text-secondary)' }}>
            {message || 'This action cannot be undone. The task will be permanently removed.'}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2.5">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="danger"
            className="flex-1 !bg-red-500 !hover:bg-red-600 !text-white !border-red-500"
            style={{ background: '#EF4444', color: 'white', borderColor: '#EF4444' }}
            onClick={onConfirm}
            loading={loading}
          >
            <Trash2 size={14} />
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;

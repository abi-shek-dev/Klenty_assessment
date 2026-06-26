import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const SIZES = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
  full: 'max-w-5xl',
};

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    const onEsc = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Physical heavy backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className={`relative w-full ${SIZES[size]} rounded-md overflow-hidden bg-brushed-metal flex flex-col max-h-[90vh]`}
          style={{
            border: '2px solid var(--border-strong)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.8), inset 0 2px 2px rgba(255,255,255,0.2), inset 0 0 10px rgba(0,0,0,0.2)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4 shrink-0 bg-brushed-metal"
            style={{
              borderBottom: '1px solid var(--border-strong)',
              boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {/* Screws for detail */}
            <div className="absolute top-4 left-4 w-2 h-2 rounded-full border border-black/50" style={{ background: 'linear-gradient(45deg, #666, #aaa)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.5)' }} />
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full border border-black/50" style={{ background: 'linear-gradient(45deg, #666, #aaa)', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.5)' }} />

            <h2
              className="text-lg font-bold ml-4 tracking-tight"
              style={{ color: 'var(--text-primary)', textShadow: 'var(--text-emboss)' }}
            >
              {title}
            </h2>

            <button
              onClick={onClose}
              className="btn-skeuo w-8 h-8 rounded-full ml-4"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default Modal;

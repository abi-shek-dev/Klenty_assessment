import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, Check } from 'lucide-react';
import { SORT_OPTIONS } from '@/utils/helpers';

const SortMenu = ({ sort, onSort }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = SORT_OPTIONS.find((o) => o.value === sort) || SORT_OPTIONS[0];

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div ref={ref} className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 h-8 px-3 rounded-xl text-[11px] font-semibold transition-all"
        style={{
          color: open ? '#818CF8' : 'var(--text-secondary)',
          background: open ? 'rgba(99,102,241,0.08)' : 'var(--bg-tertiary)',
          border: `1px solid ${open ? 'rgba(99,102,241,0.3)' : 'var(--border)'}`,
        }}
      >
        <ArrowUpDown size={11} />
        {current.label}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute right-0 top-full mt-2 w-44 rounded-xl z-50 overflow-hidden"
            style={{
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lg), 0 0 0 1px rgba(255,255,255,0.04)',
            }}
          >
            <div className="p-1">
              {SORT_OPTIONS.map((o) => (
                <motion.button
                  key={o.value}
                  whileHover={{ background: 'var(--bg-tertiary)' }}
                  onClick={() => { onSort(o.value); setOpen(false); }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors"
                  style={{
                    color: sort === o.value ? '#818CF8' : 'var(--text-secondary)',
                    background: sort === o.value ? 'rgba(99,102,241,0.08)' : 'transparent',
                  }}
                >
                  {o.label}
                  {sort === o.value && <Check size={12} style={{ color: '#818CF8' }} />}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortMenu;

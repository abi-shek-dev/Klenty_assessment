import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, SlidersHorizontal } from 'lucide-react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '@/utils/helpers';

const FilterChip = ({ label, value, options, onChange, active }) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="input-skeuo h-9 pl-3 pr-8 text-xs cursor-pointer appearance-none"
      style={{
        minWidth: '120px',
        fontWeight: 'bold',
        textShadow: 'var(--text-emboss)',
        borderColor: active ? 'var(--light-blue)' : 'var(--border-strong)',
        boxShadow: active ? 'var(--shadow-recessed), 0 0 4px rgba(96,165,250,0.5)' : 'var(--shadow-recessed)',
      }}
      aria-label={label}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
    {/* Custom arrow mimicking a metal engraving */}
    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
        <path d="M3 5l3 3 3-3" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }}/>
      </svg>
    </div>
  </div>
);

const FilterBar = ({ filters, onFilter, onReset }) => {
  const hasActive =
    filters.status !== 'all' || filters.priority !== 'all' || filters.dueDateFrom || filters.dueDateTo;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Label */}
      <div
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mr-2"
        style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}
      >
        <div className="w-8 h-8 rounded-sm flex items-center justify-center bg-brushed-metal border border-black/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_1px_2px_rgba(0,0,0,0.4)]">
          <SlidersHorizontal size={14} style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
        </div>
        Filters
      </div>

      {/* Status */}
      <FilterChip
        label="Status"
        value={filters.status}
        options={STATUS_OPTIONS}
        onChange={(v) => onFilter({ status: v })}
        active={filters.status !== 'all'}
      />

      {/* Priority */}
      <FilterChip
        label="Priority"
        value={filters.priority}
        options={PRIORITY_OPTIONS}
        onChange={(v) => onFilter({ priority: v })}
        active={filters.priority !== 'all'}
      />

      {/* Date from */}
      <input
        type="date"
        value={filters.dueDateFrom || ''}
        onChange={(e) => onFilter({ dueDateFrom: e.target.value })}
        className="input-skeuo h-9 text-xs font-bold px-3 cursor-pointer"
        style={{ width: '135px' }}
        aria-label="Due date from"
      />

      {/* Date to */}
      <input
        type="date"
        value={filters.dueDateTo || ''}
        onChange={(e) => onFilter({ dueDateTo: e.target.value })}
        className="input-skeuo h-9 text-xs font-bold px-3 cursor-pointer"
        style={{ width: '135px' }}
        aria-label="Due date to"
      />

      {/* Clear */}
      <AnimatePresence>
        {hasActive && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={onReset}
            className="btn-skeuo h-9 px-4 rounded-sm text-xs"
            style={{ color: '#ef4444' }}
          >
            <X size={14} />
            Clear
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;

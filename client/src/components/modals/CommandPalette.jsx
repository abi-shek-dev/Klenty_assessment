import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, LayoutDashboard, CheckSquare, BarChart2, Settings, Sun, Moon, ArrowRight, Command, Keyboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '@/context/TaskContext';
import { useTheme } from '@/context/ThemeContext';
import { truncate } from '@/utils/helpers';

const CommandPalette = ({ isOpen, onClose, onNewTask }) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const { tasks } = useTaskContext();
  const { toggleTheme, isDark } = useTheme();

  const NAV_CMDS = [
    { id: 'new', label: 'Create new task', icon: Plus, category: 'Actions', action: () => { onNewTask?.(); onClose(); }, accent: '#818CF8' },
    { id: 'dash', label: 'Go to Dashboard', icon: LayoutDashboard, category: 'Navigate', action: () => { navigate('/'); onClose(); } },
    { id: 'tasks', label: 'Go to Tasks', icon: CheckSquare, category: 'Navigate', action: () => { navigate('/tasks'); onClose(); } },
    { id: 'analytics', label: 'Go to Analytics', icon: BarChart2, category: 'Navigate', action: () => { navigate('/analytics'); onClose(); } },
    { id: 'settings', label: 'Go to Settings', icon: Settings, category: 'Navigate', action: () => { navigate('/settings'); onClose(); } },
    { id: 'theme', label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', icon: isDark ? Sun : Moon, category: 'Preferences', action: () => { toggleTheme(); onClose(); } },
  ];

  const taskResults = query.length >= 2
    ? tasks
        .filter((t) => t.title.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 4)
        .map((t) => ({
          id: `task-${t._id}`,
          label: truncate(t.title, 50),
          icon: CheckSquare,
          category: 'Tasks',
          action: () => { navigate('/tasks'); onClose(); },
          meta: t.status,
        }))
    : [];

  const filtered = query
    ? NAV_CMDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))
    : NAV_CMDS;

  const allItems = [...filtered, ...taskResults];

  // Group
  const groups = allItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => { setSelectedIdx(0); }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIdx((s) => Math.min(s + 1, allItems.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIdx((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); allItems[selectedIdx]?.action?.(); }
    if (e.key === 'Escape') onClose();
  };

  let globalIdx = 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-start justify-center pt-[12vh] px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative w-full max-w-lg z-10 rounded-2xl overflow-hidden"
            style={{
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-strong)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04)',
            }}
          >
            {/* Search input */}
            <div
              className="flex items-center gap-3 px-4"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <Search size={15} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search commands and tasks…"
                className="flex-1 bg-transparent py-4 text-sm outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
              <kbd
                className="shrink-0 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md"
                style={{
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-tertiary)',
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="overflow-y-auto" style={{ maxHeight: '60vh' }}>
              {allItems.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                    No results for <span style={{ color: 'var(--text-primary)' }}>"{query}"</span>
                  </p>
                </div>
              ) : (
                <div className="p-2">
                  {Object.entries(groups).map(([category, items]) => (
                    <div key={category} className="mb-1">
                      <div
                        className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: 'var(--text-tertiary)' }}
                      >
                        {category}
                      </div>
                      {items.map((item) => {
                        const idx = globalIdx++;
                        const isSelected = selectedIdx === idx;
                        const Icon = item.icon;

                        return (
                          <motion.button
                            key={item.id}
                            whileHover={{ x: 2 }}
                            onClick={item.action}
                            onMouseEnter={() => setSelectedIdx(idx)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors"
                            style={{
                              color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                              background: isSelected ? 'var(--bg-tertiary)' : 'transparent',
                            }}
                          >
                            <div
                              className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                              style={{
                                background: isSelected ? 'rgba(99,102,241,0.15)' : 'var(--bg-tertiary)',
                                color: isSelected ? '#818CF8' : 'var(--text-tertiary)',
                              }}
                            >
                              <Icon size={13} />
                            </div>
                            <span className="flex-1 text-left font-medium text-[13px]">{item.label}</span>

                            {item.accent && isSelected && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                                style={{ background: `${item.accent}20`, color: item.accent }}>
                                New
                              </span>
                            )}

                            {isSelected && (
                              <ArrowRight size={12} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className="flex items-center gap-4 px-4 py-2.5 text-[11px] font-medium"
              style={{ borderTop: '1px solid var(--border)', color: 'var(--text-tertiary)' }}
            >
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-strong)' }}>↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-strong)' }}>↵</kbd>
                select
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <Command size={11} />
                <span>K</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

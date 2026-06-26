import React from 'react';
import { Search, Command, User, AlertTriangle } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

const TopNav = ({ onCommandOpen }) => {
  const { dbStatus } = useTaskContext();

  return (
    <header
      className="sticky top-0 z-10 flex items-center gap-4 px-6 h-16 shrink-0 bg-brushed-metal"
      style={{
        borderBottom: '1px solid var(--border-strong)',
        boxShadow: '0 4px 10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      {/* Search / Command palette trigger */}
      <div className="relative flex-1 max-w-md">
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }}
        >
          <Search size={16} color="var(--text-tertiary)" strokeWidth={2.5} />
        </div>
        
        <button
          onClick={onCommandOpen}
          className="input-skeuo flex items-center w-full h-10 pl-10 pr-4 text-left"
        >
          <span className="flex-1 font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Search tasks…
          </span>
          <div className="flex items-center gap-1 opacity-70">
            <kbd
              className="flex items-center justify-center px-2 py-1 rounded-sm text-[11px] font-mono font-bold"
              style={{
                background: 'var(--surface-elevated)',
                border: '1px solid var(--border-strong)',
                boxShadow: '0 1px 1px rgba(255,255,255,0.8), inset 0 1px 2px rgba(0,0,0,0.2)',
                color: 'var(--text-secondary)',
                textShadow: 'var(--text-emboss)',
              }}
            >
              ⌘K
            </kbd>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        {/* Demo Mode Indicator */}
        {dbStatus?.demo && (
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-sm font-bold text-xs"
            style={{
              background: 'var(--surface-recessed)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-recessed)',
              color: 'var(--text-primary)',
              textShadow: 'var(--text-emboss)',
            }}
          >
            <div className="led-light on amber" />
            <span style={{ color: '#b45309' }}>Demo</span>
          </div>
        )}

        {/* Command shortcut button */}
        <button
          onClick={onCommandOpen}
          className="btn-skeuo w-10 h-10 rounded-full"
          aria-label="Command palette"
        >
          <Command size={18} />
        </button>

        {/* Avatar */}
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg"
          style={{
            background: 'linear-gradient(180deg, #60A5FA, #3B82F6)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.5)',
            border: '1px solid #1D4ED8',
            color: 'white',
            textShadow: '0 -1px 1px rgba(0,0,0,0.5)',
          }}
        >
          T
        </div>
      </div>
    </header>
  );
};

export default TopNav;

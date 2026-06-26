import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Bell, Keyboard, Zap } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const SectionHeader = ({ children }) => (
  <div className="text-xs font-bold uppercase tracking-widest px-1 pb-2 mb-2 mt-6" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>
    {children}
  </div>
);

const SettingRow = ({ icon: Icon, title, description, children }) => (
  <div
    className="flex items-center justify-between py-4 px-5 bg-brushed-metal"
    style={{ borderBottom: '1px solid var(--border-strong)', boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.1)' }}
  >
    <div className="flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
        style={{ background: 'var(--surface-recessed)', boxShadow: 'var(--shadow-recessed)', border: '1px solid var(--border-strong)' }}
      >
        <Icon size={18} style={{ color: 'var(--text-secondary)', filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
      </div>
      <div>
        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)', textShadow: 'var(--text-emboss)' }}>{title}</p>
        {description && (
          <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{description}</p>
        )}
      </div>
    </div>
    <div className="ml-6 shrink-0">{children}</div>
  </div>
);

// Skeuomorphic Physical Toggle Switch
const Toggle = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    className="relative shrink-0 focus:outline-none rounded-sm"
    style={{
      width: 50, height: 26,
      background: 'var(--surface-recessed)',
      border: '1px solid var(--border-strong)',
      boxShadow: 'var(--shadow-recessed)',
    }}
    role="switch"
    aria-checked={checked}
  >
    <motion.div
      animate={{ x: checked ? 24 : 2 }}
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      className="absolute top-1 bottom-1 w-5 rounded-sm flex items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #f0f0f0, #d4d0c8)',
        border: '1px solid var(--border-strong)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.8)',
      }}
    >
      <div className="flex flex-col gap-px">
        <div className="w-2 h-px bg-black/30" />
        <div className="w-2 h-px bg-white/50" />
        <div className="w-2 h-px bg-black/30" />
        <div className="w-2 h-px bg-white/50" />
      </div>
    </motion.div>
    {/* Status LEDs */}
    <div className={`absolute top-2.5 left-1.5 led-light ${checked ? 'on green' : 'off'}`} style={{ width: 8, height: 8 }} />
    <div className={`absolute top-2.5 right-1.5 led-light ${!checked ? 'on red' : 'off'}`} style={{ width: 8, height: 8 }} />
  </button>
);

const SettingsPage = () => {
  const { isDark, toggleTheme } = useTheme();

  const shortcuts = [
    { keys: ['⌘', 'K'], desc: 'Open Command Palette' },
    { keys: ['⌘', 'N'], desc: 'Create New Task' },
    { keys: ['Esc'], desc: 'Close modal / palette' },
    { keys: ['↑', '↓'], desc: 'Navigate palette items' },
    { keys: ['↵'], desc: 'Select item' },
  ];

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ color: 'var(--text-primary)', textShadow: 'var(--text-emboss)' }}>Settings Panel</h1>
        <p className="text-sm font-semibold" style={{ color: 'var(--text-tertiary)' }}>Configure your environment preferences</p>
      </div>

      <div className="rounded-md overflow-hidden" style={{ border: '2px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}>
        {/* Appearance */}
        <div className="bg-brushed-metal px-5 py-3 border-b border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>Appearance</h2>
        </div>
        <SettingRow icon={isDark ? Moon : Sun} title="Illumination Mode" description="Toggle panel backlighting (Dark Mode)">
          <Toggle checked={isDark} onChange={toggleTheme} />
        </SettingRow>

        {/* Notifications */}
        <div className="bg-brushed-metal px-5 py-3 border-y border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>Alerts</h2>
        </div>
        <SettingRow icon={Bell} title="System Toasts" description="Enable visual status indicators">
          <Toggle checked={true} onChange={() => {}} />
        </SettingRow>

        {/* Keyboard shortcuts */}
        <div className="bg-brushed-metal px-5 py-3 border-y border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>Input Bindings</h2>
        </div>
        <div className="bg-brushed-metal px-5 py-5 space-y-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          {shortcuts.map(({ keys, desc }) => (
            <div key={desc} className="flex items-center justify-between text-sm font-bold">
              <span style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>{desc}</span>
              <div className="flex items-center gap-1.5">
                {keys.map((k) => (
                  <kbd
                    key={k}
                    className="px-2 py-1 rounded-sm font-mono text-xs shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),_0_2px_4px_rgba(0,0,0,0.5)] border border-black/30 bg-[#e6e3dc]"
                    style={{ color: '#2a2a2a' }}
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

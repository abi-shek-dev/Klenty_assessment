import React from 'react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';

const StatCard = ({ label, value, icon: Icon, color = 'indigo', trend, suffix = '', index = 0 }) => {
  const count = useAnimatedCounter(value, 1000, index * 120);

  // Map color prop to realistic LED colors
  const getLedColor = () => {
    switch(color) {
      case 'emerald': return '#34d399';
      case 'violet': return '#a78bfa';
      case 'cyan': return '#60a5fa';
      default: return '#fbbf24';
    }
  };
  const ledColor = getLedColor();

  return (
    <div
      className="card-skeuo p-4 flex flex-col justify-between"
      style={{
        background: 'var(--surface-elevated)',
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow-elevated)',
        minHeight: '120px'
      }}
    >
      {/* Top Label area with metallic look */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-sm flex items-center justify-center bg-brushed-metal"
            style={{
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-btn)',
            }}
          >
            <Icon size={16} style={{ color: 'var(--text-primary)', filter: 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))' }} />
          </div>
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}
          >
            {label}
          </span>
        </div>

        {/* Small indicator light */}
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: ledColor,
            boxShadow: `0 0 5px ${ledColor}, inset 0 1px 2px rgba(255,255,255,0.8)`,
            border: '1px solid rgba(0,0,0,0.5)'
          }}
        />
      </div>

      {/* Recessed LCD Screen for Value */}
      <div
        className="rounded-sm flex items-center justify-end px-4 py-2 mt-auto relative overflow-hidden"
        style={{
          background: '#1a1f18',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-lcd)',
        }}
      >
        {/* LCD glare reflection */}
        <div
          className="absolute top-0 left-0 right-0 h-1/2 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)' }}
        />
        
        {/* Number segment display font style */}
        <div
          className="text-3xl font-mono tabular-nums font-bold tracking-widest relative z-10"
          style={{
            color: ledColor,
            textShadow: `0 0 8px ${ledColor}, 0 0 2px ${ledColor}`,
          }}
        >
          {count}{suffix}
        </div>
      </div>
    </div>
  );
};

export default StatCard;

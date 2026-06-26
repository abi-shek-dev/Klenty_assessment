import React from 'react';

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    dotColor: '#60A5FA',
    textColor: '#60A5FA',
    bg: 'rgba(96, 165, 250, 0.1)',
    border: 'rgba(96, 165, 250, 0.2)',
  },
  'in-progress': {
    label: 'In Progress',
    dotColor: '#A78BFA',
    textColor: '#A78BFA',
    bg: 'rgba(167, 139, 250, 0.1)',
    border: 'rgba(167, 139, 250, 0.2)',
  },
  completed: {
    label: 'Completed',
    dotColor: '#34D399',
    textColor: '#34D399',
    bg: 'rgba(52, 211, 153, 0.1)',
    border: 'rgba(52, 211, 153, 0.2)',
  },
};

const PRIORITY_CONFIG = {
  high: {
    label: 'High',
    dotColor: '#F87171',
    textColor: '#F87171',
    bg: 'rgba(248, 113, 113, 0.1)',
    border: 'rgba(248, 113, 113, 0.2)',
  },
  medium: {
    label: 'Medium',
    dotColor: '#FBBF24',
    textColor: '#FBBF24',
    bg: 'rgba(251, 191, 36, 0.1)',
    border: 'rgba(251, 191, 36, 0.2)',
  },
  low: {
    label: 'Low',
    dotColor: '#34D399',
    textColor: '#34D399',
    bg: 'rgba(52, 211, 153, 0.1)',
    border: 'rgba(52, 211, 153, 0.2)',
  },
};

const Badge = ({ type, value, size = 'sm', showDot = true }) => {
  const config = type === 'status' ? STATUS_CONFIG[value] : PRIORITY_CONFIG[value];
  if (!config) return null;

  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 gap-1',
    sm: 'text-[11px] px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold tracking-wide ${sizeClasses[size]}`}
      style={{
        color: config.textColor,
        background: config.bg,
        border: `1px solid ${config.border}`,
      }}
    >
      {showDot && (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ background: config.dotColor }}
        />
      )}
      {config.label}
    </span>
  );
};

export { STATUS_CONFIG, PRIORITY_CONFIG };
export default Badge;

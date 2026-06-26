import React from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary: {
    bg: 'linear-gradient(180deg, #60A5FA 0%, #3B82F6 100%)',
    border: '#2563EB',
    color: '#ffffff',
    textShadow: '0 -1px 1px rgba(0,0,0,0.4)',
    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.4)',
    activeBoxShadow: 'inset 0 2px 6px rgba(0,0,0,0.5), inset 0 1px 1px rgba(0,0,0,0.2), 0 1px 0 rgba(255,255,255,0.4)'
  },
  secondary: {
    bg: 'var(--surface-elevated)',
    border: 'var(--border-strong)',
    color: 'var(--text-primary)',
    textShadow: 'var(--text-emboss)',
    boxShadow: 'var(--shadow-btn)',
    activeBoxShadow: 'var(--shadow-btn-active)'
  },
  danger: {
    bg: 'linear-gradient(180deg, #F87171 0%, #EF4444 100%)',
    border: '#DC2626',
    color: '#ffffff',
    textShadow: '0 -1px 1px rgba(0,0,0,0.4)',
    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.4)',
    activeBoxShadow: 'inset 0 2px 6px rgba(0,0,0,0.5), inset 0 1px 1px rgba(0,0,0,0.2), 0 1px 0 rgba(255,255,255,0.4)'
  },
  ghost: {
    bg: 'transparent',
    border: 'transparent',
    color: 'var(--text-secondary)',
    textShadow: 'none',
    boxShadow: 'none',
    activeBoxShadow: 'var(--shadow-recessed)'
  }
};

const SIZES = {
  sm: 'h-7 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-6 text-base',
  icon: 'w-9 h-9 flex items-center justify-center p-0',
};

const Button = React.forwardRef(({
  children,
  variant = 'secondary',
  size = 'md',
  className = '',
  leftIcon,
  rightIcon,
  loading,
  disabled,
  type = 'button',
  ...props
}, ref) => {
  const v = VARIANTS[variant] || VARIANTS.secondary;
  const s = SIZES[size] || SIZES.md;
  const isDisabled = disabled || loading;

  const [isPressed, setIsPressed] = React.useState(false);

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={`relative inline-flex items-center justify-center gap-2 font-bold transition-all rounded-md select-none ${s} ${className}`}
      style={{
        background: v.bg,
        borderColor: v.border,
        borderWidth: '1px',
        borderStyle: 'solid',
        color: v.color,
        textShadow: v.textShadow,
        boxShadow: isPressed && !isDisabled ? v.activeBoxShadow : v.boxShadow,
        transform: isPressed && !isDisabled ? 'translateY(2px)' : 'translateY(0)',
        opacity: isDisabled ? 0.6 : 1,
        cursor: isDisabled ? 'not-allowed' : 'pointer'
      }}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current opacity-70" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {!loading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children && <span className="truncate">{children}</span>}
      {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;

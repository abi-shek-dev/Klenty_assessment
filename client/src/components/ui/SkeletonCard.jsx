import React from 'react';

const SkeletonBlock = ({ className = '', style = {} }) => (
  <div
    className={`rounded-sm ${className}`}
    style={{
      background: 'var(--surface-recessed)',
      boxShadow: 'var(--shadow-recessed)',
      ...style
    }}
  />
);

const SkeletonCard = ({ count = 5 }) => {
  return (
    <div className="space-y-3">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="card-skeuo p-4 flex gap-4 opacity-50"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)',
            backgroundSize: '100% 28px',
          }}
        >
          <div className="shrink-0 pt-1 w-4">
            <SkeletonBlock className="w-4 h-4 rounded-full" />
          </div>
          <div className="flex-1 space-y-2">
            <SkeletonBlock className="h-5 w-2/3" />
            <SkeletonBlock className="h-4 w-1/2" />
            <div className="flex gap-2 pt-2">
              <SkeletonBlock className="h-6 w-16" />
              <SkeletonBlock className="h-6 w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonCard;

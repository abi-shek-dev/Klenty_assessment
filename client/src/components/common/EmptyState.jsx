import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Button from './Button';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const EmptyState = ({
  title = 'No tasks yet',
  description = 'Create your first task to get started.',
  actionLabel = 'Create Task',
  onAction,
  showAction = true,
  icon: Icon,
}) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center py-24 px-8 text-center select-none"
    >
      {/* Illustration */}
      <motion.div variants={itemVariants} className="relative mb-8">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.6) 0%, transparent 70%)' }}
        />

        {/* Floating icon container */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 1, -1, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center w-24 h-24 rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 50%, rgba(6,182,212,0.08) 100%)',
            border: '1px solid rgba(99,102,241,0.2)',
            boxShadow: '0 12px 40px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Grid lines */}
          <div
            className="absolute inset-3 rounded-2xl opacity-20"
            style={{
              backgroundImage: 'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
              backgroundSize: '8px 8px',
            }}
          />

          {/* Checkmark/task illustration */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            className="relative z-10"
          >
            <rect x="6" y="12" width="22" height="3" rx="1.5" fill="rgba(129,140,248,0.6)" />
            <rect x="6" y="19" width="16" height="3" rx="1.5" fill="rgba(129,140,248,0.4)" />
            <rect x="6" y="26" width="10" height="3" rx="1.5" fill="rgba(129,140,248,0.25)" />
            <circle cx="30" cy="29" r="7" fill="rgba(99,102,241,0.8)" />
            <path d="M27 29l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          {/* Orbiting dots */}
          {[0, 120, 240].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: ['#818CF8', '#34D399', '#60A5FA'][i],
                top: '50%',
                left: '50%',
              }}
              animate={{
                x: Math.cos((angle * Math.PI) / 180) * 44,
                y: Math.sin((angle * Math.PI) / 180) * 44,
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Text */}
      <motion.h3
        variants={itemVariants}
        className="text-lg font-semibold mb-2"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </motion.h3>

      <motion.p
        variants={itemVariants}
        className="text-sm max-w-[260px] leading-relaxed mb-8"
        style={{ color: 'var(--text-secondary)' }}
      >
        {description}
      </motion.p>

      {/* CTA */}
      {showAction && onAction && (
        <motion.div variants={itemVariants}>
          <Button
            variant="primary"
            onClick={onAction}
            leftIcon={<Plus size={15} />}
          >
            {actionLabel}
          </Button>
        </motion.div>
      )}

      {/* Decorative bottom dots */}
      <motion.div variants={itemVariants} className="flex gap-1.5 mt-12 opacity-30">
        {[1, 2, 3, 2, 1].map((s, i) => (
          <motion.div
            key={i}
            className="rounded-full bg-indigo-400"
            style={{ width: s * 4, height: s * 4 }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default EmptyState;

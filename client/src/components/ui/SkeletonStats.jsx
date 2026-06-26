import React from 'react';
import { motion } from 'framer-motion';

const SkeletonStats = () => (
  <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
    {[...Array(4)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.08 }}
        className="rounded-2xl p-5"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        <div className="flex items-start justify-between mb-5">
          <div className="shimmer w-10 h-10 rounded-xl" />
          <div className="shimmer w-12 h-5 rounded-full" />
        </div>
        <div className="shimmer h-8 w-14 rounded-lg mb-2" />
        <div className="shimmer h-3 w-20 rounded-md" />
      </motion.div>
    ))}
  </div>
);

export default SkeletonStats;

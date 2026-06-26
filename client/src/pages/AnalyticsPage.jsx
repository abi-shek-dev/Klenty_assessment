import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area, Legend
} from 'recharts';
import { useTaskContext } from '@/context/TaskContext';
import { getCompletionPercent } from '@/utils/helpers';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } } };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2.5 rounded-xl text-xs"
      style={{
        background: 'var(--surface-elevated)',
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow-lg)',
        color: 'var(--text-primary)',
      }}
    >
      {label && <div className="text-[11px] mb-1" style={{ color: 'var(--text-tertiary)' }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 font-semibold">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

const SectionCard = ({ title, subtitle, children, delay = 0 }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    animate="show"
    transition={{ delay }}
    className="rounded-sm p-5"
    style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}
  >
    <div className="mb-5 bg-brushed-metal p-3 -mx-5 -mt-5 rounded-t-sm border-b border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
      <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)', textShadow: 'var(--text-emboss)' }}>{title}</h2>
      {subtitle && <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{subtitle}</p>}
    </div>
    {children}
  </motion.div>
);

const AnalyticsPage = () => {
  const { tasks, stats, fetchTasks, fetchStats } = useTaskContext();

  useEffect(() => { fetchTasks({}); fetchStats(); }, []);

  const completionPct = getCompletionPercent(stats);
  const circumference = 2 * Math.PI * 40;

  const pieData = [
    { name: 'Pending', value: stats.pending || 0, color: '#60A5FA' },
    { name: 'In Progress', value: stats.inProgress || 0, color: '#A78BFA' },
    { name: 'Completed', value: stats.completed || 0, color: '#34D399' },
  ].filter((d) => d.value > 0);

  const priorityData = [
    { name: 'High', value: tasks.filter((t) => t.priority === 'high').length, fill: '#F87171' },
    { name: 'Medium', value: tasks.filter((t) => t.priority === 'medium').length, fill: '#FBBF24' },
    { name: 'Low', value: tasks.filter((t) => t.priority === 'low').length, fill: '#34D399' },
  ];

  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const day = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = d.toISOString().split('T')[0];
    const dayTasks = tasks.filter((t) => t.createdAt?.startsWith(dateStr));
    return { day, created: dayTasks.length, completed: dayTasks.filter((t) => t.status === 'completed').length };
  });

  return (
    <div className="px-6 py-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-7">
        <h1 className="text-2xl font-bold tracking-tight mb-1" style={{ color: 'var(--text-primary)' }}>Analytics</h1>
        <p className="text-[13px]" style={{ color: 'var(--text-tertiary)' }}>Visual overview of your task metrics</p>
      </motion.div>

      {/* Completion + Summary */}
      <motion.div
        variants={fadeUp} initial="hidden" animate="show"
        className="rounded-sm p-6 mb-6 flex items-center gap-8 overflow-hidden relative"
        style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-elevated)' }}
      >
        <div className="absolute inset-0 pointer-events-none bg-brushed-metal opacity-30" />

        {/* SVG Ring as a mechanical dial */}
        <div className="relative w-28 h-28 shrink-0">
          <svg className="w-full h-full -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
            {/* Track */}
            <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-tertiary)" strokeWidth="12" style={{ filter: 'drop-shadow(inset 0 1px 2px rgba(0,0,0,0.5))' }} />
            {/* Progress */}
            <motion.circle
              cx="50" cy="50" r="40" fill="none"
              stroke="url(#ringGrad)" strokeWidth="12"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: (1 - completionPct / 100) * circumference }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
          </svg>
          {/* Center text LCD style */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-mono font-bold tracking-tighter" style={{ color: '#34d399', textShadow: '0 0 5px #34d399' }}>{completionPct}%</span>
          </div>
        </div>

        {/* Text summary */}
        <div className="relative">
          <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)', textShadow: 'var(--text-emboss)' }}>Overall Completion</h3>
          <p className="text-sm mb-4 font-bold" style={{ color: 'var(--text-secondary)' }}>
            {stats.completed} of {stats.total} tasks completed
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { label: 'Pending', count: stats.pending, color: 'blue' },
              { label: 'In Progress', count: stats.inProgress, color: 'amber' },
              { label: 'Completed', count: stats.completed, color: 'green' },
            ].map(({ label, count, color }) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`led-light on ${color}`} />
                <span className="text-[12px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  {count} <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Donut */}
        <SectionCard title="Status Distribution" delay={0.1}>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value" stroke="none">
                  {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-sm" style={{ color: 'var(--text-tertiary)' }}>No data</div>
          )}
        </SectionCard>

        {/* Priority */}
        <SectionCard title="Tasks by Priority" delay={0.15}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={priorityData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="value" name="Tasks" radius={[6, 6, 0, 0]}>
                {priorityData.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      {/* Area chart */}
      <SectionCard title="7-Day Activity" subtitle="Tasks created and completed over the last week" delay={0.2}>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={last7Days}>
            <defs>
              <linearGradient id="gCreated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34D399" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="created" name="Created" stroke="#6366F1" strokeWidth={2} fill="url(#gCreated)" dot={{ fill: '#6366F1', r: 3, strokeWidth: 0 }} activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="completed" name="Completed" stroke="#34D399" strokeWidth={2} fill="url(#gCompleted)" dot={{ fill: '#34D399', r: 3, strokeWidth: 0 }} activeDot={{ r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </SectionCard>
    </div>
  );
};

export default AnalyticsPage;

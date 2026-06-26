// Date formatting
export const formatDate = (date) => {
  if (!date) return 'No due date';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateShort = (date) => {
  if (!date) return '—';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const formatDateRelative = (date) => {
  if (!date) return '—';
  const now = new Date();
  const d = new Date(date);
  const diff = Math.round((d - now) / (1000 * 60 * 60 * 24));

  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff > 0 && diff <= 7) return `In ${diff} days`;
  if (diff < 0 && diff >= -7) return `${Math.abs(diff)} days ago`;
  return formatDateShort(date);
};

export const isOverdue = (date, status) => {
  if (!date || status === 'completed') return false;
  return new Date(date) < new Date();
};

// Priority config
export const PRIORITY_CONFIG = {
  high: {
    label: 'High',
    color: 'text-danger-500',
    bg: 'bg-danger-500/10',
    border: 'border-danger-500/20',
    dot: 'bg-danger-500',
    gradient: 'from-danger-500/20 to-danger-500/5',
  },
  medium: {
    label: 'Medium',
    color: 'text-warning-500',
    bg: 'bg-warning-500/10',
    border: 'border-warning-500/20',
    dot: 'bg-warning-500',
    gradient: 'from-warning-500/20 to-warning-500/5',
  },
  low: {
    label: 'Low',
    color: 'text-success-500',
    bg: 'bg-success-500/10',
    border: 'border-success-500/20',
    dot: 'bg-success-500',
    gradient: 'from-success-500/20 to-success-500/5',
  },
};

// Status config
export const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    color: 'text-secondary-500',
    bg: 'bg-secondary-500/10',
    border: 'border-secondary-500/20',
    dot: 'bg-secondary-500',
  },
  'in-progress': {
    label: 'In Progress',
    color: 'text-primary-400',
    bg: 'bg-primary-500/10',
    border: 'border-primary-500/20',
    dot: 'bg-primary-500',
  },
  completed: {
    label: 'Completed',
    color: 'text-success-500',
    bg: 'bg-success-500/10',
    border: 'border-success-500/20',
    dot: 'bg-success-500',
  },
};

// Highlight search text
export const highlightText = (text, query) => {
  if (!query || !text) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark class="highlight">$1</mark>');
};

// Capitalize
export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

// Truncate
export const truncate = (str, max = 80) =>
  str && str.length > max ? str.slice(0, max) + '…' : str;

// Sort options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'alphabetical', label: 'Alphabetical' },
  { value: 'priority', label: 'Priority' },
];

// Status options
export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

// Priority options
export const PRIORITY_OPTIONS = [
  { value: 'all', label: 'All Priority' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

// Completion percentage
export const getCompletionPercent = (stats) => {
  if (!stats || stats.total === 0) return 0;
  return Math.round((stats.completed / stats.total) * 100);
};

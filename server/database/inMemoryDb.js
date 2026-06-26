const { v4: uuidv4 } = require('uuid');

// In-memory store
let tasks = [];
let initialized = false;

const init = () => {
  if (initialized) return;
  initialized = true;

  // Seed with sample tasks
  const now = new Date();
  tasks = [
    {
      _id: uuidv4(),
      title: 'Design system architecture',
      description: 'Plan the overall system architecture for the new microservices platform.',
      status: 'in-progress',
      priority: 'high',
      dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      order: 0,
    },
    {
      _id: uuidv4(),
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment workflows.',
      status: 'pending',
      priority: 'high',
      dueDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
      order: 1,
    },
    {
      _id: uuidv4(),
      title: 'Write API documentation',
      description: 'Document all REST endpoints using OpenAPI 3.0 specification.',
      status: 'pending',
      priority: 'medium',
      dueDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      order: 2,
    },
    {
      _id: uuidv4(),
      title: 'Implement authentication',
      description: 'Add JWT-based authentication with refresh tokens and role-based access control.',
      status: 'completed',
      priority: 'high',
      dueDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      order: 3,
    },
    {
      _id: uuidv4(),
      title: 'Performance audit',
      description: 'Run Lighthouse audits and optimize Core Web Vitals across all pages.',
      status: 'pending',
      priority: 'low',
      dueDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      order: 4,
    },
    {
      _id: uuidv4(),
      title: 'Database optimization',
      description: 'Add proper indexes and optimize slow queries for the production database.',
      status: 'in-progress',
      priority: 'medium',
      dueDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      order: 5,
    },
    {
      _id: uuidv4(),
      title: 'Code review process',
      description: 'Establish team code review guidelines and PR templates for the repository.',
      status: 'completed',
      priority: 'medium',
      dueDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      order: 6,
    },
    {
      _id: uuidv4(),
      title: 'Mobile responsiveness fixes',
      description: 'Fix layout issues on mobile devices and improve touch interactions.',
      status: 'pending',
      priority: 'medium',
      dueDate: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000),
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      order: 7,
    },
  ];
};

// Helper: clone to avoid mutation
const clone = (obj) => JSON.parse(JSON.stringify(obj));

const findAll = ({ search, status, priority, dueDateFrom, dueDateTo, sort, page = 1, limit = 50 } = {}) => {
  let result = [...tasks];

  // Search
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
    );
  }

  // Filters
  if (status && status !== 'all') {
    result = result.filter((t) => t.status === status);
  }
  if (priority && priority !== 'all') {
    result = result.filter((t) => t.priority === priority);
  }
  if (dueDateFrom) {
    result = result.filter((t) => t.dueDate && new Date(t.dueDate) >= new Date(dueDateFrom));
  }
  if (dueDateTo) {
    result = result.filter((t) => t.dueDate && new Date(t.dueDate) <= new Date(dueDateTo));
  }

  // Sort
  if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === 'alphabetical') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'priority') {
    const order = { high: 0, medium: 1, low: 2 };
    result.sort((a, b) => (order[a.priority] || 1) - (order[b.priority] || 1));
  } else {
    // newest first (default)
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const total = result.length;
  const skip = (page - 1) * limit;
  result = result.slice(skip, skip + limit);

  return { tasks: result.map(clone), total, page, limit };
};

const findById = (id) => {
  const task = tasks.find((t) => t._id === id);
  return task ? clone(task) : null;
};

const create = (data) => {
  const task = {
    _id: uuidv4(),
    title: data.title,
    description: data.description || '',
    status: data.status || 'pending',
    priority: data.priority || 'medium',
    dueDate: data.dueDate ? new Date(data.dueDate) : null,
    createdAt: new Date(),
    updatedAt: new Date(),
    order: tasks.length,
  };
  tasks.unshift(task);
  return clone(task);
};

const update = (id, data) => {
  const idx = tasks.findIndex((t) => t._id === id);
  if (idx === -1) return null;

  tasks[idx] = {
    ...tasks[idx],
    ...data,
    _id: tasks[idx]._id,
    createdAt: tasks[idx].createdAt,
    updatedAt: new Date(),
  };

  return clone(tasks[idx]);
};

const remove = (id) => {
  const idx = tasks.findIndex((t) => t._id === id);
  if (idx === -1) return null;
  const [deleted] = tasks.splice(idx, 1);
  return clone(deleted);
};

const getStats = () => {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  return { total, pending, inProgress, completed };
};

module.exports = { init, findAll, findById, create, update, remove, getStats };

const { isUsingMongoDB } = require('../config/db');
const Task = require('../models/Task');
const inMemoryDb = require('../database/inMemoryDb');

const TaskService = {
  async findAll(options = {}) {
    const { search, status, priority, dueDateFrom, dueDateTo, sort, page = 1, limit = 50 } = options;

    if (!isUsingMongoDB()) {
      return inMemoryDb.findAll({ search, status, priority, dueDateFrom, dueDateTo, sort, page: Number(page), limit: Number(limit) });
    }

    // MongoDB implementation
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (status && status !== 'all') query.status = status;
    if (priority && priority !== 'all') query.priority = priority;
    if (dueDateFrom || dueDateTo) {
      query.dueDate = {};
      if (dueDateFrom) query.dueDate.$gte = new Date(dueDateFrom);
      if (dueDateTo) query.dueDate.$lte = new Date(dueDateTo);
    }

    let sortObj = { createdAt: -1 };
    if (sort === 'oldest') sortObj = { createdAt: 1 };
    else if (sort === 'alphabetical') sortObj = { title: 1 };
    else if (sort === 'priority') {
      // priority sort via aggregation would be complex; use JS sort for now
      sortObj = { priority: 1 };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [tasks, total] = await Promise.all([
      Task.find(query).sort(sortObj).skip(skip).limit(Number(limit)).lean(),
      Task.countDocuments(query),
    ]);

    // For priority sort with custom order
    if (sort === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      tasks.sort((a, b) => (order[a.priority] || 1) - (order[b.priority] || 1));
    }

    return { tasks, total, page: Number(page), limit: Number(limit) };
  },

  async findById(id) {
    if (!isUsingMongoDB()) return inMemoryDb.findById(id);
    return Task.findById(id).lean();
  },

  async create(data) {
    if (!isUsingMongoDB()) return inMemoryDb.create(data);
    const task = new Task(data);
    await task.save();
    return task.toJSON();
  },

  async update(id, data) {
    if (!isUsingMongoDB()) return inMemoryDb.update(id, data);
    return Task.findByIdAndUpdate(id, { ...data, updatedAt: new Date() }, { new: true, runValidators: true }).lean();
  },

  async delete(id) {
    if (!isUsingMongoDB()) return inMemoryDb.remove(id);
    return Task.findByIdAndDelete(id).lean();
  },

  async getStats() {
    if (!isUsingMongoDB()) return inMemoryDb.getStats();

    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'pending' }),
      Task.countDocuments({ status: 'in-progress' }),
      Task.countDocuments({ status: 'completed' }),
    ]);
    return { total, pending, inProgress, completed };
  },
};

module.exports = TaskService;

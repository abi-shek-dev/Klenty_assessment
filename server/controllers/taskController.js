const TaskService = require('../services/taskService');
const { getDbStatus } = require('../config/db');
const { success, error, paginated } = require('../utils/apiResponse');

// GET /api/tasks
const getAllTasks = async (req, res, next) => {
  try {
    const { search, status, priority, dueDateFrom, dueDateTo, sort, page = 1, limit = 50 } = req.query;

    const result = await TaskService.findAll({ search, status, priority, dueDateFrom, dueDateTo, sort, page, limit });

    return res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: result.tasks,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        pages: Math.ceil(result.total / result.limit),
      },
      dbStatus: getDbStatus(),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/stats
const getStats = async (req, res, next) => {
  try {
    const stats = await TaskService.getStats();
    return success(res, { ...stats, dbStatus: getDbStatus() }, 'Stats retrieved');
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await TaskService.findById(req.params.id);
    if (!task) return error(res, 'Task not found', 404);
    return success(res, task, 'Task retrieved successfully');
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const task = await TaskService.create(req.body);
    return success(res, task, 'Task created successfully', 201);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await TaskService.update(req.params.id, req.body);
    if (!task) return error(res, 'Task not found', 404);
    return success(res, task, 'Task updated successfully');
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await TaskService.delete(req.params.id);
    if (!task) return error(res, 'Task not found', 404);
    return success(res, task, 'Task deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllTasks, getStats, getTaskById, createTask, updateTask, deleteTask };

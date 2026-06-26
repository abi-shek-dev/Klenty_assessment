const { error } = require('../utils/apiResponse');

const notFoundHandler = (req, res, next) => {
  error(res, `Route ${req.method} ${req.originalUrl} not found`, 404);
};

const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.message);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return error(res, 'Validation failed', 422, errors);
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    return error(res, 'Invalid resource ID', 400);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return error(res, `Duplicate value for field: ${field}`, 409);
  }

  // Default
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  error(res, message, statusCode);
};

module.exports = { notFoundHandler, errorHandler };

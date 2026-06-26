const { validationResult } = require('express-validator');
const { error } = require('../utils/apiResponse');

const validate = (validations) => {
  return async (req, res, next) => {
    for (const validation of validations) {
      await validation.run(req);
    }

    const errors = validationResult(req);
    if (errors.isEmpty()) return next();

    const formatted = errors.array().map((e) => ({
      field: e.path || e.param,
      message: e.msg,
    }));

    return error(res, 'Validation failed', 422, formatted);
  };
};

module.exports = { validate };

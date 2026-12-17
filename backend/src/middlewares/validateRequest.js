const AppError = require('../utils/AppError');

/**
 * Validates req.body, req.query, and req.params against Zod schemas.
 * Stores parsed results on req.validated (safe with Express 5 read-only req.query).
 */
const validateRequest = (schemas = {}) => async (req, res, next) => {
  try {
    const validated = {};

    if (schemas.params) {
      validated.params = await schemas.params.parseAsync(req.params);
      req.params = validated.params;
    }
    if (schemas.query) {
      validated.query = await schemas.query.parseAsync(req.query);
    }
    if (schemas.body) {
      validated.body = await schemas.body.parseAsync(req.body);
      req.body = validated.body;
    }

    req.validated = validated;
    return next();
  } catch (err) {
    if (err && err.name === 'ZodError') {
      return next(
        new AppError('Validation failed', 400, 'VALIDATION_ERROR', err.issues)
      );
    }
    return next(err);
  }
};

module.exports = validateRequest;

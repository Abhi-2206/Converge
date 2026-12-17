const env = require('../config/env');

const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let code = err.code || 'INTERNAL_ERROR';
  let message = err.message || 'Something went wrong';
  let details = err.details || null;

  if (err.name === 'ZodError') {
    statusCode = 400;
    code = 'VALIDATION_ERROR';
    message = 'Validation failed';
    details = err.issues;
  } else if (err.code === 'P2002') {
    statusCode = 409;
    code = 'CONFLICT';
    message = 'A record with this unique value already exists';
    details = err.meta || null;
  } else if (err.code === 'P2025') {
    statusCode = 404;
    code = 'NOT_FOUND';
    message = 'Requested record was not found';
  } else if (err.code === 'P2003') {
    statusCode = 400;
    code = 'FOREIGN_KEY_ERROR';
    message = 'Referenced record does not exist';
  }

  if (statusCode >= 500 && env.NODE_ENV === 'production' && !err.isOperational) {
    message = 'Internal server error';
    details = null;
  }

  if (env.NODE_ENV !== 'test') {
    console.error(`[${code}] ${statusCode} - ${err.message}`);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
      ...(env.NODE_ENV === 'development' && statusCode >= 500 ? { stack: err.stack } : {}),
    },
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};

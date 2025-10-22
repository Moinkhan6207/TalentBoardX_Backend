// src/middlewares/errorHandler.js
import { logError } from '../utils/logger.js';

export const errorHandler = (err, req, res, next) => {
  // Log full error (stack etc.) for developers/ops
  logError(err);

  // Default status and message
  const status = err.status || 500;
  const message = err.message || 'Something went wrong';

  // Handle Zod validation errors (Zod sets name = 'ZodError')
  if (err.name === 'ZodError' || err?.issues) {
    const issues = err.errors || err.issues || [];
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: issues.map((e) => ({
        path: Array.isArray(e.path) ? e.path.join('.') : e.path,
        message: e.message,
      })),
    });
  }

  // For production: avoid leaking stack trace. For dev you can include more.
  return res.status(status).json({
    success: false,
    message,
  });
};

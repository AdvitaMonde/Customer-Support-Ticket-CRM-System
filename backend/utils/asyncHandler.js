/**
 * Wraps async route handlers so thrown errors / rejected promises
 * are forwarded to Express's centralized error handler instead of
 * crashing the process or requiring repetitive try/catch blocks.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;

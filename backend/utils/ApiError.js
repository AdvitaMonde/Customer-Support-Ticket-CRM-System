/**
 * Custom error class carrying an HTTP status code so the centralized
 * error handler can respond appropriately.
 */
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default ApiError;

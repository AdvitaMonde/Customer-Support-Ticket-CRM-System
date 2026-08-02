import ApiError from "../utils/ApiError.js";

/**
 * Restricts a route to one or more roles, e.g. allowRoles("agent").
 * Must be used AFTER the `protect` middleware so req.user is set.
 */
const allowRoles =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new ApiError(403, "Forbidden: insufficient permissions");
    }
    next();
  };

export default allowRoles;

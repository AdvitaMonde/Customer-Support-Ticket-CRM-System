import { body, validationResult } from "express-validator";
import ApiError from "../utils/ApiError.js";

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => e.msg)
      .join(", ");
    return next(new ApiError(400, message));
  }
  next();
};

export const syncUserRules = [
  body("name").trim().isLength({ min: 2, max: 60 }).withMessage("Name must be 2-60 characters"),
  body("email").isEmail().withMessage("A valid email is required"),
  body("photoURL").optional({ checkFalsy: true }).isURL().withMessage("photoURL must be a valid URL"),
];

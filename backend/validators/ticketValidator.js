import { body, param, validationResult } from "express-validator";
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

export const createTicketRules = [
  body("customerName").trim().isLength({ min: 2, max: 80 }).withMessage("Customer name must be 2-80 characters"),
  body("customerEmail").isEmail().withMessage("A valid customer email is required"),
  body("subject").trim().isLength({ min: 5, max: 120 }).withMessage("Subject must be 5-120 characters"),
  body("description").trim().isLength({ min: 10, max: 3000 }).withMessage("Description must be 10-3000 characters"),
  body("priority").optional().isIn(["Low", "Medium", "High"]).withMessage("Invalid priority"),
  body("category").optional().isIn(["Technical", "Billing", "General", "Other"]).withMessage("Invalid category"),
];

export const updateTicketRules = [
  param("id").isMongoId().withMessage("Invalid ticket id"),
  body("status").optional().isIn(["Open", "In Progress", "Resolved", "Closed"]).withMessage("Invalid status"),
  body("priority").optional().isIn(["Low", "Medium", "High"]).withMessage("Invalid priority"),
  body("category").optional().isIn(["Technical", "Billing", "General", "Other"]).withMessage("Invalid category"),
  body("assignedTo").optional({ checkFalsy: true }).isMongoId().withMessage("Invalid assignedTo id"),
];

export const noteRules = [
  param("id").isMongoId().withMessage("Invalid ticket id"),
  body("note").trim().isLength({ min: 1, max: 1000 }).withMessage("Note must be 1-1000 characters"),
];

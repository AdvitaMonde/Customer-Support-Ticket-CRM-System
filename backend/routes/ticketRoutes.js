import express from "express";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  addNote,
} from "../controllers/ticketController.js";
import protect from "../middleware/authMiddleware.js";
import allowRoles from "../middleware/roleMiddleware.js";
import {
  validate,
  createTicketRules,
  updateTicketRules,
  noteRules,
} from "../validators/ticketValidator.js";

const router = express.Router();

router.use(protect);

router.route("/").post(createTicketRules, validate, createTicket).get(getTickets);

router
  .route("/:id")
  .get(getTicketById)
  .put(updateTicketRules, validate, updateTicket)
  .delete(allowRoles("agent"), deleteTicket);

router.post("/:id/notes", allowRoles("agent"), noteRules, validate, addNote);

export default router;

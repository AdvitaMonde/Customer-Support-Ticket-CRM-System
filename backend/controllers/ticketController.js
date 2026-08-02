import Ticket from "../models/Ticket.js";
import Note from "../models/Note.js";
import generateTicketId from "../utils/generateTicketId.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

/**
 * POST /api/tickets
 * Customers create tickets for themselves; agents may create on behalf
 * of a customer by supplying customerName/customerEmail directly.
 */
export const createTicket = asyncHandler(async (req, res) => {
  const { customerName, customerEmail, subject, description, priority, category } = req.body;

  const ticketId = await generateTicketId();

  const ticket = await Ticket.create({
    ticketId,
    customerName,
    customerEmail,
    subject,
    description,
    priority,
    category,
    createdBy: req.user._id,
  });

  res.status(201).json({ success: true, data: ticket });
});

/**
 * GET /api/tickets
 * Supports search, filters, sorting, and pagination.
 * Customers only see their own tickets; agents see everything.
 */
export const getTickets = asyncHandler(async (req, res) => {
  const {
    search = "",
    status,
    priority,
    category,
    sort = "newest",
    page = 1,
    limit = 10,
  } = req.query;

  const query = {};

  // Role-based visibility
  if (req.user.role === "customer") {
    query.createdBy = req.user._id;
  }

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (category) query.category = category;

  if (search) {
    query.$or = [
      { ticketId: { $regex: search, $options: "i" } },
      { customerName: { $regex: search, $options: "i" } },
      { customerEmail: { $regex: search, $options: "i" } },
      { subject: { $regex: search, $options: "i" } },
    ];
  }

  const sortMap = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
  };

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const skip = (pageNum - 1) * limitNum;

  const [tickets, total] = await Promise.all([
    Ticket.find(query)
      .sort(sortMap[sort] || sortMap.newest)
      .skip(skip)
      .limit(limitNum)
      .populate("assignedTo", "name email photoURL")
      .populate("createdBy", "name email"),
    Ticket.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    data: tickets,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  });
});

/**
 * GET /api/tickets/:id
 */
export const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id)
    .populate("assignedTo", "name email photoURL")
    .populate("createdBy", "name email");

  if (!ticket) throw new ApiError(404, "Ticket not found");

  if (
    req.user.role === "customer" &&
    ticket.createdBy._id.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, "Forbidden: not your ticket");
  }

  const notes = await Note.find({ ticketId: ticket._id })
    .populate("author", "name role photoURL")
    .sort({ createdAt: 1 });

  res.status(200).json({ success: true, data: { ticket, notes } });
});

/**
 * PUT /api/tickets/:id
 * Agents can update status, priority, category, assignment.
 * Customers may only edit subject/description while ticket is Open.
 */
export const updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) throw new ApiError(404, "Ticket not found");

  if (req.user.role === "agent") {
    const { status, priority, category, assignedTo, subject, description } = req.body;
    if (status !== undefined) ticket.status = status;
    if (priority !== undefined) ticket.priority = priority;
    if (category !== undefined) ticket.category = category;
    if (assignedTo !== undefined) ticket.assignedTo = assignedTo || null;
    if (subject !== undefined) ticket.subject = subject;
    if (description !== undefined) ticket.description = description;
  } else {
    if (ticket.createdBy.toString() !== req.user._id.toString()) {
      throw new ApiError(403, "Forbidden: not your ticket");
    }
    if (ticket.status !== "Open") {
      throw new ApiError(400, "Ticket can only be edited while status is Open");
    }
    const { subject, description } = req.body;
    if (subject !== undefined) ticket.subject = subject;
    if (description !== undefined) ticket.description = description;
  }

  await ticket.save();
  res.status(200).json({ success: true, data: ticket });
});

/**
 * DELETE /api/tickets/:id — agents only (enforced via route middleware)
 */
export const deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) throw new ApiError(404, "Ticket not found");

  await Note.deleteMany({ ticketId: ticket._id });
  await ticket.deleteOne();

  res.status(200).json({ success: true, message: "Ticket deleted" });
});

/**
 * POST /api/tickets/:id/notes — agents only (enforced via route middleware)
 */
export const addNote = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) throw new ApiError(404, "Ticket not found");

  const note = await Note.create({
    ticketId: ticket._id,
    author: req.user._id,
    note: req.body.note,
  });

  const populated = await note.populate("author", "name role photoURL");

  res.status(201).json({ success: true, data: populated });
});

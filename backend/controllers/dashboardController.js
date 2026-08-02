import Ticket from "../models/Ticket.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * GET /api/dashboard/stats
 * Returns aggregate counts used by dashboard cards + charts.
 * Customers get stats scoped to their own tickets; agents get global stats.
 */
export const getDashboardStats = asyncHandler(async (req, res) => {
  const baseFilter = req.user.role === "customer" ? { createdBy: req.user._id } : {};

  const [statusAgg, priorityAgg, total, recent] = await Promise.all([
    Ticket.aggregate([{ $match: baseFilter }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
    Ticket.aggregate([{ $match: baseFilter }, { $group: { _id: "$priority", count: { $sum: 1 } } }]),
    Ticket.countDocuments(baseFilter),
    Ticket.find(baseFilter).sort({ createdAt: -1 }).limit(5).populate("createdBy", "name email"),
  ]);

  const statusCounts = { Open: 0, "In Progress": 0, Resolved: 0, Closed: 0 };
  statusAgg.forEach((s) => (statusCounts[s._id] = s.count));

  const priorityCounts = { Low: 0, Medium: 0, High: 0 };
  priorityAgg.forEach((p) => (priorityCounts[p._id] = p.count));

  res.status(200).json({
    success: true,
    data: {
      total,
      statusCounts,
      priorityCounts,
      recent,
    },
  });
});

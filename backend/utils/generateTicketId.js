import Counter from "../models/Counter.js";

/**
 * Atomically increments a shared counter and returns a zero-padded
 * ticket ID like TKT-0001. Using findOneAndUpdate with upsert avoids
 * duplicate IDs even under concurrent ticket creation.
 */
const generateTicketId = async () => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "ticketId" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  const padded = String(counter.seq).padStart(4, "0");
  return `TKT-${padded}`;
};

export default generateTicketId;

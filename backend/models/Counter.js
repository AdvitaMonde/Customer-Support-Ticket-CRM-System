import mongoose from "mongoose";

/**
 * Used to atomically generate sequential, human-friendly ticket IDs
 * such as TKT-0001, TKT-0002, ... without race conditions.
 */
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const Counter = mongoose.model("Counter", counterSchema);
export default Counter;

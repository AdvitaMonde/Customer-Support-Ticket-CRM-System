import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    role: {
      type: String,
      enum: ["customer", "agent"],
      default: "customer",
    },
    photoURL: {
      type: String,
      default: "",
    },
    provider: {
      type: String,
      enum: ["password", "google.com"],
      default: "password",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;

import admin from "../config/firebaseAdmin.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

/**
 * Verifies the Firebase ID token sent in the Authorization header
 * ("Bearer <token>"), then attaches the corresponding MongoDB user
 * document (with role) to req.user for downstream handlers.
 */
export const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Not authorized, no token provided");
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = await admin.auth().verifyIdToken(token);
  } catch (err) {
    throw new ApiError(401, "Not authorized, token invalid or expired");
  }

  const user = await User.findOne({ firebaseUid: decoded.uid });
  

    console.log("Firebase UID:", decoded.uid);
    console.log("Mongo User:", user);



  if (!user) {
    throw new ApiError(401, "Not authorized, user not found in database");
  }

  req.user = user;
  req.firebaseUser = decoded;
  next();
});

export default protect;



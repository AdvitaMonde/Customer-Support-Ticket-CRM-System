import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * POST /api/auth/register
 * POST /api/auth/login
 * POST /api/auth/google
 *
 * All three effectively "sync" a Firebase-authenticated user into
 * MongoDB: Firebase handles the actual credential verification on
 * the client, and this endpoint (protected by the `protect`
 * middleware, which validates the ID token) creates the Mongo user
 * record on first sign-in or returns the existing one.
 */



// export const syncUser = asyncHandler(async (req, res) => {
//   const { uid, email, name: tokenName, picture, firebase } = req.firebaseUser;
//   const provider = firebase?.sign_in_provider || "password";

//   let user = await User.findOne({ firebaseUid: uid });

//   if (!user) {
//     user = await User.create({
//       firebaseUid: uid,
//       name: req.body.name || tokenName || email.split("@")[0],
//       email,
//       photoURL: req.body.photoURL || picture || "",
//       provider,
//       role: "customer",
//     });
//   }

//   res.status(200).json({ success: true, data: user });
// });



export const syncUser = asyncHandler(async (req, res) => {
  console.log("===== syncUser called =====");
  console.log("Body:", req.body);

  const { uid, email, name, photoURL, provider } = req.body;

  let user = await User.findOne({ firebaseUid: uid });

  console.log("Existing user:", user);

  if (!user) {
    console.log("Creating new user...");

    user = await User.create({
      firebaseUid: uid,
      name: name || email.split("@")[0],
      email,
      photoURL: photoURL || "",
      provider: provider || "password",
      role: "customer",
    });

    console.log("Created user:", user);
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});


/**
 * GET /api/auth/profile
 */
export const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
});

/**
 * PUT /api/auth/profile
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const { name, photoURL } = req.body;

  if (name) req.user.name = name;
  if (photoURL !== undefined) req.user.photoURL = photoURL;

  await req.user.save();

  res.status(200).json({ success: true, data: req.user });
});

/**
 * GET /api/auth/agents
 * Returns all support agents, used to populate "Assign Ticket" dropdown.
 */
export const listAgents = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: "agent" }).select("name email photoURL");
  res.status(200).json({ success: true, data: agents });
});

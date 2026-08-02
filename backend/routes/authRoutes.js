import express from "express";
import { syncUser, getProfile, updateProfile, listAgents } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";
import allowRoles from "../middleware/roleMiddleware.js";
import { validate, syncUserRules } from "../validators/authValidator.js";

const router = express.Router();

// All three "auth" endpoints verify the Firebase ID token via `protect`
// and then create/return the matching MongoDB user document.
router.post("/register",syncUserRules, validate, syncUser);
router.post("/login", syncUser);
router.post("/google",syncUser);

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

router.get("/agents", protect, allowRoles("agent"), listAgents);

export default router;

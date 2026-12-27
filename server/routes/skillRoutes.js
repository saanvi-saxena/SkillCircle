import express from "express";
import {
  getAllUsers,
  findSkillMatches,
  getMutualMatches,
} from "../controllers/skillController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all users
router.get("/", protect, getAllUsers);

// Search users by skill
router.get("/search", protect, findSkillMatches);

// Get mutual skill exchange matches
router.get("/matches", protect, getMutualMatches);

export default router;
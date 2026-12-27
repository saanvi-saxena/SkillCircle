import express from "express";

import {
  bookSession,
  getMySessions,
  updateSessionStatus,
} from "../controllers/sessionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Book a learning session
router.post("/", protect, bookSession);

// Get logged-in user's sessions
router.get("/my-sessions", protect, getMySessions);

// Update session status
router.put("/:id/status", protect, updateSessionStatus);

export default router;
import express from "express";

import {
  createProject,
  getAllProjects,
  getProjectById,
  joinProject,
} from "../controllers/projectController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Create project
router.post("/", protect, createProject);

// Get all projects
router.get("/", protect, getAllProjects);

// Get project details
router.get("/:id", protect, getProjectById);

// Join project
router.post("/:id/join", protect, joinProject);

export default router;
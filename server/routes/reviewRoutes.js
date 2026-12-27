import express from "express";
import {
  createReview,
  getUserReviews,
  getMyWrittenReviews,
} from "../controllers/reviewController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createReview);

// Reviews written by the logged-in user
router.get("/my-written", protect, getMyWrittenReviews);


// Reviews received by a user
router.get("/:userId", protect, getUserReviews);


export default router;
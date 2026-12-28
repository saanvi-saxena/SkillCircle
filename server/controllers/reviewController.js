
import Review from "../models/Review.js";
import Session from "../models/Session.js";
import Notification from "../models/Notification.js";

// Create a review after a completed session
export const createReview = async (req, res) => {
  try {
    const { sessionId, rating, comment } = req.body;

    if (!sessionId || !rating) {
      return res.status(400).json({
        success: false,
        message: "Session ID and rating are required",
      });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const session = await Session.findById(sessionId);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    if (session.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Only completed sessions can be reviewed",
      });
    }

    const isStudent =
      session.student.toString() === req.user._id.toString();

    if (!isStudent) {
      return res.status(403).json({
        success: false,
        message: "Only the student can review this session",
      });
    }

    const review = await Review.create({
      reviewer: req.user._id,
      reviewee: session.teacher,
      session: session._id,
      rating,
      comment,
    });

    try {
      await Notification.create({
        recipient: session.teacher,
        sender: req.user._id,
        type: "new_review",
        message: `You received a new ${rating}-star review for "${session.title}".`,
        relatedSession: session._id,
      });
    } catch (notificationError) {
      console.error(
        "Review notification error:",
        notificationError.message
      );
    }

    res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this session",
      });
    }

    console.error("Create review error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while submitting review",
    });
  }
};

// Get reviews received by a particular user
export const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      reviewee: req.params.userId,
    })
      .populate("reviewer", "name")
      .populate("session", "title skill")
      .sort({ createdAt: -1 });

    const totalReviews = reviews.length;

    const averageRating =
      totalReviews === 0
        ? 0
        : reviews.reduce((sum, review) => sum + review.rating, 0) /
          totalReviews;

    res.status(200).json({
      success: true,
      totalReviews,
      averageRating: Number(averageRating.toFixed(2)),
      reviews,
    });
  } catch (error) {
    console.error("Get reviews error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while fetching reviews",
    });
  }
};

// Get reviews written by the logged-in student
export const getMyWrittenReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      reviewer: req.user._id,
    })
      .populate("reviewee", "name")
      .populate("session", "title skill")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get written reviews error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while fetching written reviews",
    });
  }
};

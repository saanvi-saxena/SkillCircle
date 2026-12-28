
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    type: {
      type: String,
      enum: [
        "session_booked",
        "session_accepted",
        "session_rejected",
        "session_completed",
        "session_cancelled",
        "new_review",
      ],
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    relatedSession: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Notification = mongoose.model(
  "Notification",
  notificationSchema
);

export default Notification;

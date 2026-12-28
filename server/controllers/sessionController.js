import Session from "../models/Session.js";
import User from "../models/user.js";
import Notification from "../models/Notification.js";

// Book a learning session
export const bookSession = async (req, res) => {
  try {
    const {
      title,
      skill,
      description,
      teacher,
      scheduledAt,
      duration,
    } = req.body;

    if (!title || !skill || !teacher || !scheduledAt) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required session details",
      });
    }

    if (new Date(scheduledAt) <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Session date must be in the future",
      });
    }

    if (teacher.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot book a session with yourself",
      });
    }

    const teacherExists = await User.findById(teacher);

    if (!teacherExists) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const session = await Session.create({
      title,
      skill,
      description,
      teacher,
      student: req.user._id,
      scheduledAt,
      duration: duration || 60,
    });

    try {
      await Notification.create({
        recipient: teacher,
        sender: req.user._id,
        type: "session_booked",
        message: `You have a new session booking request for ${title}.`,
        relatedSession: session._id,
      });
    } catch (notificationError) {
      console.error("Booking notification error:", notificationError.message);
    }

    res.status(201).json({
      success: true,
      message: "Learning session booked successfully",
      session,
    });
  } catch (error) {
    console.error("Book session error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while booking session",
    });
  }
};

// Get sessions for logged-in user
export const getMySessions = async (req, res) => {
  try {
    const sessions = await Session.find({
      $or: [
        { teacher: req.user._id },
        { student: req.user._id },
      ],
    })
      .populate("teacher", "name email")
      .populate("student", "name email")
      .sort({ scheduledAt: 1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      sessions,
    });
  } catch (error) {
    console.error("Get sessions error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while fetching sessions",
    });
  }
};

// Update session status
export const updateSessionStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["accepted", "completed", "cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session status",
      });
    }

    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    const isTeacher = session.teacher.toString() === req.user._id.toString();
    const isStudent = session.student.toString() === req.user._id.toString();

    if (!isTeacher && !isStudent) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this session",
      });
    }

    if (status === "accepted" && !isTeacher) {
      return res.status(403).json({
        success: false,
        message: "Only the teacher can accept a session",
      });
    }

    const previousStatus = session.status;

session.status = status;
await session.save();

if (previousStatus !== status) {
  let recipient = null;
  let notificationType = null;
  let message = "";

  if (status === "accepted") {
    recipient = session.student;
    notificationType = "session_accepted";
    message = `Your session "${session.title}" has been accepted.`;
  } else if (status === "completed") {
    recipient = session.student;
    notificationType = "session_completed";
    message = `Your session "${session.title}" has been marked as completed.`;
  } else if (status === "cancelled") {
    recipient = isTeacher ? session.student : session.teacher;
    notificationType = "session_cancelled";
    message = `Your session "${session.title}" has been cancelled.`;
  }

  if (recipient && notificationType) {
    try {
      await Notification.create({
        recipient,
        sender: req.user._id,
        type: notificationType,
        message,
        relatedSession: session._id,
      });
    } catch (notificationError) {
      console.error(
        "Session status notification error:",
        notificationError.message
      );
    }
  }
}

    res.status(200).json({
      success: true,
      message: "Session status updated successfully",
      session,
    });
  } catch (error) {
    console.error("Update session error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while updating session",
    });
  }
};
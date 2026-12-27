import User from "../models/user.js";

// Get all users for skill discovery
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("Get users error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while fetching users",
    });
  }
};

// Find users who can teach a skill
export const findSkillMatches = async (req, res) => {
  try {
    const { skill } = req.query;

    if (!skill || !skill.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a skill to search",
      });
    }

    const users = await User.find({
      _id: { $ne: req.user._id },
      skillsToTeach: {
        $regex: skill.trim(),
        $options: "i",
      },
    }).select("-password");

    res.status(200).json({
      success: true,
      skill,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("Skill search error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while searching skills",
    });
  }
};

// Find mutual skill exchange matches
export const getMutualMatches = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);

    const users = await User.find({
      _id: { $ne: req.user._id },
      skillsToTeach: { $in: currentUser.skillsToLearn },
      skillsToLearn: { $in: currentUser.skillsToTeach },
    }).select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      matches: users,
    });
  } catch (error) {
    console.error("Mutual matching error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while finding matches",
    });
  }
};
import Project from "../models/Project.js";

// Create a new project
export const createProject = async (req, res) => {
  try {
    const { title, description, skillsRequired } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Project title and description are required",
      });
    }

    const project = await Project.create({
      title,
      description,
      skillsRequired: skillsRequired || [],
      createdBy: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while creating project",
    });
  }
};

// Get all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("createdBy", "name email")
      .populate("members", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get projects error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while fetching projects",
    });
  }
};

// Get single project
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("members", "name");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Invalid project ID or server error",
    });
  }
};

// Join a project
export const joinProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.members.some(
      (member) => member.toString() === req.user._id.toString()
    )) {
      return res.status(400).json({
        success: false,
        message: "You are already a member of this project",
      });
    }

    if (project.status !== "open") {
      return res.status(400).json({
        success: false,
        message: "This project is not accepting new members",
      });
    }

    project.members.push(req.user._id);
    await project.save();

    res.status(200).json({
      success: true,
      message: "Successfully joined project",
      project,
    });
  } catch (error) {
    console.error("Join project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while joining project",
    });
  }
};
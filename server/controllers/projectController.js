const Project = require("../models/Project");

// ======================================
// CREATE PROJECT
// ======================================
const createProject = async (req, res) => {
  try {
    const {
      title,
      tagline,
      description,
      githubLink,
      liveLink,
      techStack,
      category,
      difficulty,
      requiredRoles,
      requiredSkills,
      needMap,
      maxTeamSize,
      collaborationStatus,
      status,
      visibility,
      isHackathonProject,
      hackathonName,
      coverImage,
      screenshots,
      tags,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    const project = await Project.create({
      title: title.trim(),
      tagline: tagline?.trim() || "",
      description: description.trim(),
      owner: req.user._id,

      githubLink: githubLink?.trim() || "",
      liveLink: liveLink?.trim() || "",

      techStack: Array.isArray(techStack) ? techStack : [],
      category: category || "Web Development",
      difficulty: difficulty || "Intermediate",

      requiredRoles: Array.isArray(requiredRoles)
        ? requiredRoles
        : [],

      requiredSkills: Array.isArray(requiredSkills)
        ? requiredSkills
        : [],

      needMap:
        needMap && typeof needMap === "object"
          ? needMap
          : {},

      maxTeamSize: maxTeamSize || 4,
      currentTeamSize: 1,

      collaborationStatus:
        collaborationStatus || "Open",

      status: status || "Idea",

      visibility: visibility || "Public",

      isHackathonProject: Boolean(
        isHackathonProject
      ),

      hackathonName:
        isHackathonProject && hackathonName
          ? hackathonName.trim()
          : "",

      coverImage: coverImage || "",

      screenshots: Array.isArray(screenshots)
        ? screenshots
        : [],

      tags: Array.isArray(tags) ? tags : [],
    });

    const populatedProject =
      await Project.findById(project._id).populate(
        "owner",
        "name email skills interests preferredRoles isAvailableForTeam"
      );

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: populatedProject,
    });
  } catch (error) {
    console.error(
      "Create Project Error:",
      error.message
    );

    if (error.name === "ValidationError") {
      const validationErrors = Object.values(
        error.errors
      ).map((item) => item.message);

      return res.status(400).json({
        success: false,
        message: "Project validation failed",
        errors: validationErrors,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create project",
    });
  }
};

// ======================================
// GET ALL PROJECTS
// ======================================
const getAllProjects = async (req, res) => {
  try {
    const {
      search,
      category,
      difficulty,
      status,
      collaborationStatus,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {
      visibility: "Public",
    };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (status) filter.status = status;
    if (collaborationStatus)
      filter.collaborationStatus =
        collaborationStatus;

    if (search) {
      filter.$text = {
        $search: search,
      };
    }

    const currentPage = Math.max(
      Number(page) || 1,
      1
    );

    const perPage = Math.min(
      Math.max(Number(limit) || 10, 1),
      50
    );

    const skip =
      (currentPage - 1) * perPage;

    const [projects, totalProjects] =
      await Promise.all([
        Project.find(filter)
          .populate(
            "owner",
            "name email skills preferredRoles isAvailableForTeam"
          )
          .sort({
            createdAt: -1,
          })
          .skip(skip)
          .limit(perPage),

        Project.countDocuments(filter),
      ]);

    return res.status(200).json({
      success: true,
      count: projects.length,
      totalProjects,
      currentPage,
      totalPages: Math.ceil(
        totalProjects / perPage
      ),
      projects,
    });
  } catch (error) {
    console.error(
      "Get Projects Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to fetch projects",
    });
  }
};

// ======================================
// GET SINGLE PROJECT
// ======================================
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(
      req.params.id
    )
      .populate(
        "owner",
        "name email skills interests preferredRoles isAvailableForTeam"
      )
      .populate("likedBy", "name")
      .populate("bookmarkedBy", "name");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (project.visibility === "Private") {
      return res.status(403).json({
        success: false,
        message: "This project is private",
      });
    }

    project.views += 1;
    await project.save();

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    console.error(
      "Get Project Error:",
      error.message
    );

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to fetch project",
    });
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
};
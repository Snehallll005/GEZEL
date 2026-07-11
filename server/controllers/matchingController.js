const Project = require("../models/Project");
const { calculateMatch } = require("../engines/matchingEngine");

const getProjectMatch = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const userSkills = Array.isArray(req.user.skills)
      ? req.user.skills
      : [];

    const matchResult = calculateMatch(userSkills, project);

    return res.status(200).json({
      success: true,
      project: {
        id: project._id,
        title: project.title,
        requiredSkills: project.requiredSkills,
        requiredRoles: project.requiredRoles,
      },
      match: matchResult,
    });
  } catch (error) {
    console.error("Project Match Error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to calculate project match",
    });
  }
};

module.exports = {
  getProjectMatch,
};
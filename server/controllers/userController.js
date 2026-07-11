const User = require("../models/User");

const updateProfile = async (req, res) => {
  try {
    const {
      name,
      skills,
      interests,
      preferredRoles,
      isAvailableForTeam,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (name !== undefined) {
      user.name = name.trim();
    }

    if (skills !== undefined) {
      user.skills = skills;
    }

    if (interests !== undefined) {
      user.interests = interests;
    }

    if (preferredRoles !== undefined) {
      user.preferredRoles = preferredRoles;
    }

    if (isAvailableForTeam !== undefined) {
      user.isAvailableForTeam = isAvailableForTeam;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        skills: user.skills,
        interests: user.interests,
        preferredRoles: user.preferredRoles,
        isAvailableForTeam: user.isAvailableForTeam,
      },
    });
  } catch (error) {
    console.error("Update Profile Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile",
    });
  }
};

module.exports = {
  updateProfile,
};
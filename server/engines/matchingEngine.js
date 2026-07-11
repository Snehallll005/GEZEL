const { generateSkillDNA } = require("./skillDNAEngine");

const calculateMatch = (userSkills = [], project) => {
  const userDNA = generateSkillDNA(userSkills);

  const requiredSkills = project.requiredSkills || [];
  const requiredRoles = project.requiredRoles || [];

  const userSkillSet = new Set(
    userSkills.map((skill) => skill.toLowerCase())
  );

  const matchedSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((skill) => {
    if (userSkillSet.has(skill.toLowerCase())) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  let score = 0;

  // Skill Match (70%)
  if (requiredSkills.length > 0) {
    score +=
      (matchedSkills.length / requiredSkills.length) * 70;
  }

  // Collaboration Score (15%)
  if (project.collaborationStatus === "Open") {
    score += 15;
  }

  // Team Availability (15%)
  if (
    project.currentTeamSize <
    project.maxTeamSize
  ) {
    score += 15;
  }

  return {
    score: Math.round(score),

    matchedSkills,

    missingSkills,

    requiredRoles,

    userDNA,
  };
};

module.exports = {
  calculateMatch,
};
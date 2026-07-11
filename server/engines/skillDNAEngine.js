const {
  SKILL_DICTIONARY,
  normalizeSkill,
} = require("./skillDictionary");

const DNA_CATEGORIES = [
  "programming",
  "frontend",
  "backend",
  "database",
  "api",
  "cloud",
  "deployment",
  "ai",
  "data",
  "uiux",
  "testing",
  "documentation",
  "presentation",
  "leadership",
  "communication",
  "collaboration",
];

const createEmptyDNA = () => {
  return DNA_CATEGORIES.reduce((dna, category) => {
    dna[category] = 0;
    return dna;
  }, {});
};

const generateSkillDNA = (skills = []) => {
  const dna = createEmptyDNA();
  const recognizedSkills = [];
  const unrecognizedSkills = [];

  const uniqueSkills = [
    ...new Set(
      skills
        .filter(Boolean)
        .map(normalizeSkill)
    ),
  ];

  uniqueSkills.forEach((skill) => {
    const skillWeights = SKILL_DICTIONARY[skill];

    if (!skillWeights) {
      unrecognizedSkills.push(skill);
      return;
    }

    recognizedSkills.push(skill);

    Object.entries(skillWeights).forEach(
      ([category, weight]) => {
        if (dna[category] !== undefined) {
          dna[category] += weight;
        }
      }
    );
  });

  Object.keys(dna).forEach((category) => {
    dna[category] = Math.min(
      Math.round(dna[category]),
      100
    );
  });

  const strongestAreas = Object.entries(dna)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([category, score]) => ({
      category,
      score,
    }));

  const overallScore =
    strongestAreas.length > 0
      ? Math.round(
          strongestAreas.reduce(
            (sum, item) => sum + item.score,
            0
          ) / strongestAreas.length
        )
      : 0;

  return {
    overallScore,
    dna,
    strongestAreas,
    recognizedSkills,
    unrecognizedSkills,
  };
};

module.exports = {
  generateSkillDNA,
};
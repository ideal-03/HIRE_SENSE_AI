const { calculateATSScore } = require("../utils/scoreHelper");

const calculateScore = (extractedSkills, extractedText, jobRoles) => {
  return calculateATSScore(extractedSkills, extractedText, jobRoles);
};

module.exports = { calculateScore };

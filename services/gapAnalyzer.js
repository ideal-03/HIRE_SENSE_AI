const analyzeGaps = (matchedRoles) => {
  const topRole = matchedRoles[0];
  if (!topRole) return [];
  return topRole.missingSkills;
};

module.exports = { analyzeGaps };

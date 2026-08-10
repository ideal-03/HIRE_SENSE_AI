const JobRole = require("../models/JobRole");

const matchRoles = async (extractedSkills) => {
  const roles = await JobRole.find({});
  const results = [];

  for (const role of roles) {
    const required = role.requiredSkills;
    const found = required.filter(rs => extractedSkills.includes(rs));
    const missing = required.filter(rs => !extractedSkills.includes(rs));
    const matchPercent = Math.round((found.length / required.length) * 100);
    results.push({
      roleName: role.roleName,
      matchPercent,
      foundSkills: found,
      missingSkills: missing,
      description: role.description
    });
  }

  return results.sort((a, b) => b.matchPercent - a.matchPercent);
};

module.exports = { matchRoles };

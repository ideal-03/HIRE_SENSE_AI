const SkillMaster = require("../models/SkillMaster");

const extractSkills = async (text) => {
  const lowerText = text.toLowerCase();
  const allSkills = await SkillMaster.find({});
  const foundSkills = [];

  for (const skill of allSkills) {
    const allKeywords = [skill.skillName.toLowerCase(), ...skill.synonyms.map(s => s.toLowerCase())];
    const found = allKeywords.some(kw => {
      const escaped = kw.replace(/[.+]/g, "\\$&").replace(/\s+/g, "\\s+");
      const regex = new RegExp(`(^|[\\s,;:()/\\-])${escaped}([\\s,;:()/\\-]|$)`, "i");
      return regex.test(lowerText);
    });
    if (found) foundSkills.push(skill.skillName);
  }

  return [...new Set(foundSkills)];
};

module.exports = { extractSkills };

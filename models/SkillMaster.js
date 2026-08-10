const mongoose = require("mongoose");

const skillMasterSchema = new mongoose.Schema({
  skillName: { type: String, required: true },
  category: { type: String, required: true },
  synonyms: [{ type: String }]
});

module.exports = mongoose.model("SkillMaster", skillMasterSchema);

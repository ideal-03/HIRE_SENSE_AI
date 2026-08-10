const mongoose = require("mongoose");

const jobRoleSchema = new mongoose.Schema({
  roleName: { type: String, required: true },
  description: { type: String },
  requiredSkills: [{ type: String }],
  preferredSkills: [{ type: String }]
});

module.exports = mongoose.model("JobRole", jobRoleSchema);

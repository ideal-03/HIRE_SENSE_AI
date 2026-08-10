const mongoose = require("mongoose");

const analysisReportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", required: true },
    extractedSkills: [{ type: String }],
    matchedRoles: [
      {
        roleName: String,
        matchPercent: Number,
        missingSkills: [String]
      }
    ],
    missingSkills: [{ type: String }],
    atsScore: { type: Number, default: 0 },
    suggestions: [{ type: String }],
    roadmap: [{ type: String }],
    resumeFileName: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AnalysisReport", analysisReportSchema);

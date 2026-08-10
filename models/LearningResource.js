const mongoose = require("mongoose");

const learningResourceSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  resourceTitle: { type: String, required: true },
  resourceLink: { type: String, required: true }
});

module.exports = mongoose.model("LearningResource", learningResourceSchema);

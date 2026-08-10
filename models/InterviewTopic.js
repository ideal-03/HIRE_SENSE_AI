const mongoose = require("mongoose");

const interviewTopicSchema = new mongoose.Schema({
  roleName: { type: String, required: true },
  topics: [{ type: String }]
});

module.exports = mongoose.model("InterviewTopic", interviewTopicSchema);

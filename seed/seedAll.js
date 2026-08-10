require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");

const SkillMaster = require("../models/SkillMaster");
const JobRole = require("../models/JobRole");
const InterviewTopic = require("../models/InterviewTopic");
const LearningResource = require("../models/LearningResource");

const skillsData = require("./skillsData");
const rolesData = require("./rolesData");
const interviewTopicsData = require("./interviewTopicsData");
const learningResourcesData = require("./learningResourcesData");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hiresense_ai";

const seedAll = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected for Seeding...");

    await SkillMaster.deleteMany({});
    await JobRole.deleteMany({});
    await InterviewTopic.deleteMany({});
    await LearningResource.deleteMany({});

    await SkillMaster.insertMany(skillsData);
    console.log(`✅ ${skillsData.length} skills seeded`);

    await JobRole.insertMany(rolesData);
    console.log(`✅ ${rolesData.length} job roles seeded`);

    await InterviewTopic.insertMany(interviewTopicsData);
    console.log(`✅ ${interviewTopicsData.length} interview topic sets seeded`);

    await LearningResource.insertMany(learningResourcesData);
    console.log(`✅ ${learningResourcesData.length} learning resources seeded`);

    console.log("\n🎉 All seed data inserted successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exit(1);
  }
};

seedAll();

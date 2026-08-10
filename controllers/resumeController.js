const path = require("path");
const Resume = require("../models/Resume");
const AnalysisReport = require("../models/AnalysisReport");
const InterviewTopic = require("../models/InterviewTopic");
const { parseResume } = require("../services/resumeParser");
const { extractSkills } = require("../services/skillExtractor");
const { matchRoles } = require("../services/roleMatcher");
const { analyzeGaps } = require("../services/gapAnalyzer");
const { calculateScore } = require("../services/atsScorer");
const { generateSuggestions } = require("../services/suggestionEngine");
const { generateRoadmap } = require("../services/roadmapEngine");

const getUploadPage = (req, res) => {
  res.render("resume/upload", { user: req.session.user, error: null });
};

const uploadAndAnalyze = async (req, res) => {
  try {
    if (!req.file) {
      return res.render("resume/upload", {
        user: req.session.user,
        error: "Please upload a PDF or DOCX file."
      });
    }

    const filePath = path.resolve(req.file.path);
    console.log("File uploaded:", filePath);

    const extractedText = await parseResume(filePath);

    if (!extractedText || extractedText.trim().length < 30) {
      return res.render("resume/upload", {
        user: req.session.user,
        error: "Could not extract text from resume. Please try a text-based PDF or DOCX file."
      });
    }

    const resume = await new Resume({
      userId: req.session.user.id,
      originalFileName: req.file.originalname,
      filePath: filePath,
      extractedText
    }).save();

    const extractedSkills = await extractSkills(extractedText);
    const matchedRoles = await matchRoles(extractedSkills);
    const missingSkills = analyzeGaps(matchedRoles);
    const atsScore = calculateScore(extractedSkills, extractedText);
    const suggestions = generateSuggestions(missingSkills);
    const roadmap = generateRoadmap(matchedRoles);

    let interviewTopics = [];
    if (matchedRoles.length > 0) {
      const topRole = matchedRoles[0].roleName;
      const topicDoc = await InterviewTopic.findOne({ roleName: topRole });
      if (topicDoc) interviewTopics = topicDoc.topics;
    }

    const report = await new AnalysisReport({
      userId: req.session.user.id,
      resumeId: resume._id,
      extractedSkills,
      matchedRoles: matchedRoles.map(r => ({
        roleName: r.roleName,
        matchPercent: r.matchPercent,
        missingSkills: r.missingSkills
      })),
      missingSkills,
      atsScore,
      suggestions,
      roadmap,
      resumeFileName: req.file.originalname
    }).save();

    console.log("Analysis complete. Report ID:", report._id);
    res.redirect(`/result/${report._id}`);

  } catch (error) {
    console.error("Upload/Analyze Error:", error.message);
    res.render("resume/upload", {
      user: req.session.user,
      error: "Analysis failed: " + error.message
    });
  }
};

const getResult = async (req, res) => {
  try {
    const report = await AnalysisReport.findById(req.params.id);

    if (!report || report.userId.toString() !== req.session.user.id.toString()) {
      return res.redirect("/dashboard");
    }

    const topRole = report.matchedRoles[0] ? report.matchedRoles[0].roleName : null;
    let interviewTopics = [];

    if (topRole) {
      const topicDoc = await InterviewTopic.findOne({ roleName: topRole });
      if (topicDoc) interviewTopics = topicDoc.topics;
    }

    res.render("resume/result", {
      user: req.session.user,
      report,
      interviewTopics
    });
  } catch (error) {
    console.error("Result Error:", error.message);
    res.redirect("/dashboard");
  }
};

module.exports = { getUploadPage, uploadAndAnalyze, getResult };
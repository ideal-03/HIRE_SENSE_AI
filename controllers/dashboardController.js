const AnalysisReport = require("../models/AnalysisReport");

const getDashboard = async (req, res) => {
  try {
    const recentReports = await AnalysisReport.find({ userId: req.session.user.id })
      .sort({ createdAt: -1 })
      .limit(3);
    const totalReports = await AnalysisReport.countDocuments({ userId: req.session.user.id });
    res.render("dashboard/dashboard", { user: req.session.user, recentReports, totalReports });
  } catch (error) {
    console.error("Dashboard Error:", error.message);
    res.render("dashboard/dashboard", { user: req.session.user, recentReports: [], totalReports: 0 });
  }
};

module.exports = { getDashboard };

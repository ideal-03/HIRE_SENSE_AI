const AnalysisReport = require("../models/AnalysisReport");

const getSavedReports = async (req, res) => {
  try {
    const reports = await AnalysisReport.find({ userId: req.session.user.id }).sort({ createdAt: -1 });
    res.render("reports/savedReports", { user: req.session.user, reports });
  } catch (error) {
    console.error("Reports Error:", error.message);
    res.render("reports/savedReports", { user: req.session.user, reports: [] });
  }
};

const deleteReport = async (req, res) => {
  try {
    await AnalysisReport.findOneAndDelete({ _id: req.params.id, userId: req.session.user.id });
    res.redirect("/reports");
  } catch (error) {
    res.redirect("/reports");
  }
};

module.exports = { getSavedReports, deleteReport };

const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const { isAuthenticated } = require("../middleware/authMiddleware");

router.get("/reports", isAuthenticated, reportController.getSavedReports);
router.post("/reports/delete/:id", isAuthenticated, reportController.deleteReport);

module.exports = router;

const express = require("express");
const router = express.Router();
const resumeController = require("../controllers/resumeController");
const { isAuthenticated } = require("../middleware/authMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

router.get("/upload", isAuthenticated, resumeController.getUploadPage);
router.post("/upload", isAuthenticated, upload.single("resume"), resumeController.uploadAndAnalyze);
router.get("/result/:id", isAuthenticated, resumeController.getResult);

module.exports = router;

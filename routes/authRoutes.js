const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.get("/signup", authController.getSignupPage);
router.post("/signup", authController.signupUser);
router.get("/login", authController.getLoginPage);
router.post("/login", authController.loginUser);
router.get("/logout", authController.logoutUser);

module.exports = router;

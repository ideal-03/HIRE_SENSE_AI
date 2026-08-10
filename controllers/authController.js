const bcrypt = require("bcryptjs");
const User = require("../models/User");

const getSignupPage = (req, res) => res.render("auth/signup");
const getLoginPage = (req, res) => res.render("auth/login");

const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.render("auth/signup", { error: "Email already registered. Please login." });
    const hashedPassword = await bcrypt.hash(password, 10);
    await new User({ name, email, password: hashedPassword }).save();
    res.redirect("/login");
  } catch (error) {
    console.error("Signup Error:", error.message);
    res.render("auth/signup", { error: "Signup failed. Try again." });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.render("auth/login", { error: "Invalid email or password." });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.render("auth/login", { error: "Invalid email or password." });
    req.session.user = { id: user._id, name: user.name, email: user.email };
    req.session.save(() => res.redirect("/dashboard"));
  } catch (error) {
    console.error("Login Error:", error.message);
    res.render("auth/login", { error: "Login failed. Try again." });
  }
};

const logoutUser = (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
};

module.exports = { getSignupPage, getLoginPage, signupUser, loginUser, logoutUser };

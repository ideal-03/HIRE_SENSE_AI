const express = require("express");
const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");
const session = require("express-session");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Auto-create uploads folder if missing
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log("Created uploads/ directory");
}

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(session({
  secret: process.env.SESSION_SECRET || "hiresense_secret",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/dashboardRoutes"));
app.use("/", require("./routes/resumeRoutes"));
app.use("/", require("./routes/reportRoutes"));

app.get("/", (req, res) => {
  if (req.session && req.session.user) return res.redirect("/dashboard");
  res.render("index");
});

app.use((req, res) => {
  res.status(404).redirect("/");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
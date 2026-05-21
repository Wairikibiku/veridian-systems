const express = require("express");
const app = express();

const workingHours = require("../middleware/workingHours");

// Middleware
app.use(workingHours);

// Static files
app.use(express.static("public"));

// View engine
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});




const express = require("express");

const authRoutes = require("./modules/auth/auth.routes");

const app = express();

// Parse incoming JSON
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "APIHub backend is running"
  });
});

// Register auth routes
app.use("/api/auth", authRoutes);

module.exports = app;

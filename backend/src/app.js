
const express = require("express");

const authRoutes = require("./modules/auth/auth.routes");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Your existing routes

// Parse incoming JSON
app.use(express.json());

const userRoutes = require("./modules/users/user.routes");

app.use("/api/users", userRoutes);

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

// app.js  –  Express entry point
require("dotenv").config();

const express        = require("express");
const studentRoutes  = require("./routes/studentRoutes");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────
app.use("/api/students", studentRoutes);

// Health-check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student API is running 🚀",
    endpoints: {
      getAll:    "GET    /api/students",
      getOne:    "GET    /api/students/:id",
      create:    "POST   /api/students",
      fullUpdate:"PUT    /api/students/:id",
      partialUpd:"PATCH  /api/students/:id",
      delete:    "DELETE /api/students/:id",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error." });
});

// ── Start server ──────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Server running on http://localhost:${PORT}`);
});

module.exports = app;

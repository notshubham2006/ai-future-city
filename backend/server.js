// ============================================
// AI Future City Designer - Backend Server
// ============================================

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const cityRoutes = require("./routes/cityRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json({ limit: "10mb" }));

// ── Routes ──────────────────────────────────
app.use("/api", cityRoutes);
app.use("/api", chatRoutes);

// ── Health Check ────────────────────────────
app.get("/", (req, res) => {
  res.json({ status: "AI Future City Designer API is running 🏙️" });
});

// ── Global Error Handler ────────────────────
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ error: "Internal server error", details: err.message });
});

// ── MongoDB Connection + Server Start ───────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    // Start server even without DB so other routes still work
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT} (no DB)`));
  });

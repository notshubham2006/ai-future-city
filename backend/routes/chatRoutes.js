// ── Chat Routes ──────────────────────────────
const express = require("express");
const router = express.Router();
const { chat } = require("../controllers/chatController");

router.post("/chat", chat); // AI urban planning chatbot

module.exports = router;

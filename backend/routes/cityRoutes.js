// ── City Routes ──────────────────────────────
const express = require("express");
const router = express.Router();
const { generateCity, saveDesign, getDesigns, deleteDesign, proxyImage } = require("../controllers/cityController");

router.post("/generate-city", generateCity);   // Generate AI city image
router.post("/save-design", saveDesign);        // Save design to DB
router.get("/designs", getDesigns);             // Get all saved designs
router.delete("/designs/:id", deleteDesign);    // Delete a design
router.get("/proxy-image", proxyImage);         // Proxy image to bypass external API issues

module.exports = router;

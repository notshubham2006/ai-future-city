// ── Design Model ────────────────────────────
// Stores each generated city design in MongoDB

const mongoose = require("mongoose");

const designSchema = new mongoose.Schema(
  {
    prompt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    style: {
      type: String,
      default: "futuristic",
      enum: ["futuristic", "cyberpunk", "eco-friendly", "smart-city", "utopian", "industrial"],
    },
    tags: [{ type: String, trim: true }],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model("Design", designSchema);

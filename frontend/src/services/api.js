// ── API Service ──────────────────────────────
// All backend API calls are centralized here
// Base URL comes from .env file

import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 60000, // 60 seconds (image generation can be slow)
});

// ── City Generation ──────────────────────────
export const generateCity = (prompt, style) =>
  API.post("/generate-city", { prompt, style });

// ── Save Design ──────────────────────────────
export const saveDesign = (data) =>
  API.post("/save-design", data);

// ── Get All Saved Designs ────────────────────
export const getDesigns = () =>
  API.get("/designs");

// ── Delete a Design ──────────────────────────
export const deleteDesign = (id) =>
  API.delete(`/designs/${id}`);

// ── Chat with AI ─────────────────────────────
export const sendChatMessage = (message, history) =>
  API.post("/chat", { message, history });

// ── Proxy Image ──────────────────────────────
export const getProxyImageUrl = (url) =>
  `${API.defaults.baseURL}/proxy-image?url=${encodeURIComponent(url)}`;

export default API;

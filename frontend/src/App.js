// ── App.js ───────────────────────────────────
// Root component — handles page routing

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import GalleryPage from "./pages/GalleryPage";
import "./styles/global.css";

function App() {
  const [currentPage, setCurrentPage] = useState("landing");

  // Simple client-side navigation
  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {/* Subtle grid overlay — defined in global.css */}
      <div className="grid-overlay" />

      {/* Top navigation bar */}
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      {/* Page content */}
      {currentPage === "landing"   && <LandingPage onNavigate={navigate} />}
      {currentPage === "dashboard" && <Dashboard />}
      {currentPage === "gallery"   && <GalleryPage onNavigate={navigate} />}
    </div>
  );
}

export default App;

// ── Navbar Component ─────────────────────────
import React, { useState, useEffect } from "react";

const Navbar = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: "0 32px",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: scrolled
        ? "rgba(5, 5, 15, 0.95)"
        : "rgba(5, 5, 15, 0.7)",
      backdropFilter: "blur(20px)",
      borderBottom: scrolled
        ? "1px solid rgba(0,212,255,0.2)"
        : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      {/* Logo */}
      <div
        onClick={() => onNavigate("landing")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
      >
        {/* City icon */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="2" y="14" width="5" height="12" fill="#00d4ff" opacity="0.8"/>
          <rect x="9" y="8" width="5" height="18" fill="#00d4ff"/>
          <rect x="16" y="11" width="5" height="15" fill="#9b59ff" opacity="0.9"/>
          <rect x="23" y="16" width="3" height="10" fill="#9b59ff" opacity="0.7"/>
          <rect x="0" y="26" width="28" height="2" fill="#00d4ff" opacity="0.4"/>
        </svg>
        <span style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "1rem",
          fontWeight: 700,
          color: "#f0f4ff",
          letterSpacing: "1px",
        }}>
          FUTURE<span style={{ color: "#00d4ff" }}>CITY</span>
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: 8 }}>
        {[
          { id: "landing", label: "Home" },
          { id: "dashboard", label: "Design" },
          { id: "gallery", label: "Gallery" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              background: currentPage === item.id
                ? "rgba(0,212,255,0.15)"
                : "transparent",
              color: currentPage === item.id ? "#00d4ff" : "#8892b0",
              border: currentPage === item.id
                ? "1px solid rgba(0,212,255,0.4)"
                : "1px solid transparent",
              padding: "7px 18px",
              borderRadius: 8,
              fontFamily: "Exo 2, sans-serif",
              fontSize: "0.85rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (currentPage !== item.id) {
                e.target.style.color = "#f0f4ff";
                e.target.style.borderColor = "rgba(255,255,255,0.15)";
              }
            }}
            onMouseLeave={(e) => {
              if (currentPage !== item.id) {
                e.target.style.color = "#8892b0";
                e.target.style.borderColor = "transparent";
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;

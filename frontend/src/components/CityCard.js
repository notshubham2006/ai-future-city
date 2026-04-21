// ── CityCard Component ───────────────────────
// Displays a saved city design with actions

import React, { useState } from "react";
import { getProxyImageUrl } from "../services/api";

const CityCard = ({ design, onDelete }) => {
  const [hovered, setHovered] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Format date nicely
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  // Download image directly
  const handleDownload = async () => {
    const proxyUrl = getProxyImageUrl(design.imageUrl);
    try {
      const response = await fetch(proxyUrl);
      const contentType = response.headers.get("content-type") || "image/jpeg";
      // Determine correct extension from actual content type
      let ext = "jpg";
      if (contentType.includes("png")) ext = "png";
      else if (contentType.includes("webp")) ext = "webp";
      else if (contentType.includes("gif")) ext = "gif";

      const arrayBuffer = await response.arrayBuffer();
      const blob = new Blob([arrayBuffer], { type: contentType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `city-${design._id.slice(-6)}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // If direct download fails, open in new tab
      window.open(proxyUrl, "_blank");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this city design?")) return;
    setDeleting(true);
    await onDelete(design._id);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 16,
        overflow: "hidden",
        border: hovered
          ? "1px solid rgba(0,212,255,0.4)"
          : "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.03)",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 8px 32px rgba(0,212,255,0.15)" : "none",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}>
        <img
          src={getProxyImageUrl(design.imageUrl)}
          alt={design.prompt}
          crossOrigin="anonymous"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        {/* Fallback for expired URLs */}
        <div style={{
          display: "none",
          width: "100%",
          height: "100%",
          background: "rgba(0,212,255,0.05)",
          alignItems: "center",
          justifyContent: "center",
          color: "#8892b0",
          fontSize: "0.8rem",
          flexDirection: "column",
          gap: 8,
        }}>
          <span style={{ fontSize: "2rem" }}>🏙️</span>
          <span>Image expired</span>
        </div>

        {/* Overlay with actions on hover */}
        {hovered && (
          <div style={{
            position: "absolute",
            inset: 0,
            background: "rgba(5,5,15,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}>
            <button onClick={handleDownload} style={{
              background: "rgba(0,212,255,0.2)",
              color: "#00d4ff",
              border: "1px solid rgba(0,212,255,0.5)",
              padding: "8px 16px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: "0.8rem",
              fontFamily: "Exo 2, sans-serif",
            }}>
              ↓ Download
            </button>
            <button onClick={handleDelete} disabled={deleting} style={{
              background: "rgba(255,60,60,0.2)",
              color: "#ff6b6b",
              border: "1px solid rgba(255,60,60,0.4)",
              padding: "8px 16px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: "0.8rem",
              fontFamily: "Exo 2, sans-serif",
            }}>
              {deleting ? "..." : "✕ Delete"}
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "12px 14px" }}>
        <p style={{
          fontSize: "0.85rem",
          color: "#f0f4ff",
          fontFamily: "Exo 2, sans-serif",
          marginBottom: 6,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {design.prompt}
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontSize: "0.72rem",
            color: "#00d4ff",
            background: "rgba(0,212,255,0.1)",
            padding: "2px 8px",
            borderRadius: 10,
            border: "1px solid rgba(0,212,255,0.2)",
          }}>
            {design.style || "futuristic"}
          </span>
          <span style={{ fontSize: "0.72rem", color: "#4a5568" }}>
            {design.createdAt ? formatDate(design.createdAt) : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CityCard;

// ── Gallery Page ──────────────────────────────
import React, { useState, useEffect } from "react";
import CityCard from "../components/CityCard";
import { getDesigns, deleteDesign } from "../services/api";

const GalleryPage = ({ onNavigate }) => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStyle, setFilterStyle] = useState("all");

  useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getDesigns();
      setDesigns(data.designs);
    } catch (err) {
      setError("Failed to load designs. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDesign(id);
      setDesigns((prev) => prev.filter((d) => d._id !== id));
    } catch {
      alert("Failed to delete design.");
    }
  };

  // Get unique styles for filter buttons
  const styles = ["all", ...new Set(designs.map((d) => d.style).filter(Boolean))];

  // Filter designs by selected style
  const filtered = filterStyle === "all"
    ? designs
    : designs.filter((d) => d.style === filterStyle);

  return (
    <div style={{
      minHeight: "100vh",
      padding: "88px 24px 60px",
      maxWidth: 1200,
      margin: "0 auto",
    }}>

      {/* Header Row */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        marginBottom: 32,
        flexWrap: "wrap",
        gap: 16,
      }}>
        <div>
          <h1 style={{
            fontFamily: "Orbitron, monospace",
            fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
            color: "#f0f4ff",
            marginBottom: 6,
          }}>
            SAVED <span style={{ color: "#00d4ff" }}>DESIGNS</span>
          </h1>
          <p style={{ color: "#8892b0", fontFamily: "Exo 2, sans-serif", fontSize: "0.88rem" }}>
            {designs.length} {designs.length === 1 ? "city" : "cities"} in your collection
          </p>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={fetchDesigns}
            style={{
              background: "transparent",
              color: "#8892b0",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "9px 18px",
              borderRadius: 10,
              fontFamily: "Exo 2, sans-serif",
              fontSize: "0.82rem",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#f0f4ff"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#8892b0"}
          >
            ↻ Refresh
          </button>
          <button
            onClick={() => onNavigate("dashboard")}
            style={{
              background: "linear-gradient(135deg, #00d4ff, #9b59ff)",
              color: "#fff",
              border: "none",
              padding: "9px 22px",
              borderRadius: 10,
              fontFamily: "Orbitron, monospace",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "1px",
              transition: "all 0.2s",
            }}
          >
            + NEW CITY
          </button>
        </div>
      </div>

      {/* Style Filter Tabs */}
      {designs.length > 0 && (
        <div style={{
          display: "flex",
          gap: 8,
          marginBottom: 28,
          flexWrap: "wrap",
        }}>
          {styles.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStyle(s)}
              style={{
                padding: "6px 16px",
                borderRadius: 20,
                cursor: "pointer",
                fontFamily: "Exo 2, sans-serif",
                fontSize: "0.8rem",
                background: filterStyle === s ? "rgba(0,212,255,0.2)" : "rgba(255,255,255,0.04)",
                color: filterStyle === s ? "#00d4ff" : "#8892b0",
                border: filterStyle === s
                  ? "1px solid rgba(0,212,255,0.4)"
                  : "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.2s",
                textTransform: "capitalize",
              }}
            >
              {s === "all" ? `All (${designs.length})` : s}
            </button>
          ))}
        </div>
      )}

      {/* Loading Spinner */}
      {loading && (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{
            width: 44,
            height: 44,
            border: "3px solid rgba(255,255,255,0.08)",
            borderTopColor: "#00d4ff",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 16px",
          }} />
          <p style={{ color: "#8892b0", fontFamily: "Exo 2, sans-serif" }}>Loading your cities...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div style={{
          background: "rgba(255,60,60,0.08)",
          border: "1px solid rgba(255,60,60,0.25)",
          borderRadius: 12,
          padding: "24px",
          color: "#ff8888",
          textAlign: "center",
          fontFamily: "Exo 2, sans-serif",
        }}>
          <div style={{ fontSize: "2rem", marginBottom: 12 }}>⚠️</div>
          <p>{error}</p>
          <button
            onClick={fetchDesigns}
            style={{
              marginTop: 16,
              background: "rgba(255,60,60,0.15)",
              color: "#ff8888",
              border: "1px solid rgba(255,60,60,0.3)",
              padding: "8px 20px",
              borderRadius: 8,
              cursor: "pointer",
              fontFamily: "Exo 2, sans-serif",
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && designs.length === 0 && (
        <div style={{
          textAlign: "center",
          padding: "80px 24px",
          border: "1px dashed rgba(255,255,255,0.1)",
          borderRadius: 20,
        }}>
          <div style={{ fontSize: "4rem", marginBottom: 16 }}>🏙️</div>
          <h3 style={{
            fontFamily: "Orbitron, monospace",
            color: "#8892b0",
            fontSize: "1rem",
            marginBottom: 8,
          }}>
            NO DESIGNS YET
          </h3>
          <p style={{ color: "#4a5568", fontFamily: "Exo 2, sans-serif", marginBottom: 24 }}>
            Generate and save your first futuristic city to see it here.
          </p>
          <button
            onClick={() => onNavigate("dashboard")}
            style={{
              background: "rgba(0,212,255,0.15)",
              color: "#00d4ff",
              border: "1px solid rgba(0,212,255,0.4)",
              padding: "11px 28px",
              borderRadius: 10,
              cursor: "pointer",
              fontFamily: "Exo 2, sans-serif",
              fontSize: "0.9rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,212,255,0.25)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,212,255,0.15)"}
          >
            Generate your first city →
          </button>
        </div>
      )}

      {/* Designs Grid */}
      {!loading && filtered.length > 0 && (
        <>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 20,
          }}>
            {filtered.map((design) => (
              <CityCard key={design._id} design={design} onDelete={handleDelete} />
            ))}
          </div>

          {/* Count footer */}
          <p style={{
            textAlign: "center",
            color: "#4a5568",
            fontSize: "0.78rem",
            marginTop: 40,
            fontFamily: "Exo 2, sans-serif",
          }}>
            Showing {filtered.length} of {designs.length} designs
          </p>
        </>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default GalleryPage;

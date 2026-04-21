// ── Dashboard Page ────────────────────────────
import React, { useState } from "react";
import ChatBot from "../components/ChatBot";
import { generateCity, saveDesign, getProxyImageUrl } from "../services/api";

const STYLE_OPTIONS = [
  "futuristic", "cyberpunk", "eco-friendly",
  "smart-city", "utopian", "industrial"
];

const EXAMPLE_PROMPTS = [
  "Eco-friendly smart city with vertical forests and solar panels",
  "Cyberpunk megacity at night with neon lights and flying cars",
  "Floating ocean city with transparent domes and wave energy",
  "Underground bunker civilization with bioluminescent lighting",
];

const Dashboard = () => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("futuristic");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);
  const [lastPrompt, setLastPrompt] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setImageUrl(null);
    setSaved(false);

    try {
      const { data } = await generateCity(prompt, style);
      setImageUrl(data.imageUrl);
      setLastPrompt(prompt);
    } catch (err) {
      setError(err.response?.data?.error || "Generation failed. Check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!imageUrl) return;
    setSaving(true);
    try {
      await saveDesign({ prompt, imageUrl, style });
      setSaved(true);
    } catch {
      alert("Failed to save. Is MongoDB connected?");
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    if (!imageUrl) return;
    const proxyUrl = getProxyImageUrl(imageUrl);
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
      a.download = `city-generated.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(proxyUrl, "_blank");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      padding: "88px 24px 40px",
      maxWidth: 1400,
      margin: "0 auto",
    }}>
      {/* Page Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
          color: "#f0f4ff",
          marginBottom: 6,
        }}>
          CITY <span style={{ color: "#00d4ff" }}>GENERATOR</span>
        </h1>
        <p style={{ color: "#8892b0", fontFamily: "Exo 2, sans-serif", fontSize: "0.9rem" }}>
          Describe your ideal futuristic city and watch AI bring it to life
        </p>
      </div>

      {/* Main 2-column layout */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 380px",
        gap: 24,
        alignItems: "start",
      }}>

        {/* ── LEFT COLUMN: Generator ── */}
        <div>

          {/* Prompt Input Card */}
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 24,
            marginBottom: 16,
          }}>
            <label style={{
              display: "block",
              color: "#00d4ff",
              fontFamily: "Orbitron, monospace",
              fontSize: "0.72rem",
              letterSpacing: "2px",
              marginBottom: 10,
            }}>
              CITY CONCEPT
            </label>

            {/* Text area for prompt */}
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && e.ctrlKey) handleGenerate(); }}
              placeholder="Describe your futuristic city… e.g. 'A cyberpunk city with floating platforms and neon-lit skyscrapers above the clouds'"
              rows={3}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#f0f4ff",
                padding: "12px 16px",
                borderRadius: 10,
                fontFamily: "Exo 2, sans-serif",
                fontSize: "0.95rem",
                outline: "none",
                resize: "vertical",
                lineHeight: 1.6,
                boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#00d4ff")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />

            {/* Style Pills */}
            <div style={{ marginTop: 16 }}>
              <label style={{
                display: "block",
                color: "#8892b0",
                fontSize: "0.78rem",
                marginBottom: 8,
                fontFamily: "Exo 2, sans-serif",
              }}>
                City Style
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {STYLE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 20,
                      cursor: "pointer",
                      fontFamily: "Exo 2, sans-serif",
                      fontSize: "0.78rem",
                      background: style === s ? "rgba(0,212,255,0.2)" : "rgba(255,255,255,0.04)",
                      color: style === s ? "#00d4ff" : "#8892b0",
                      border: style === s
                        ? "1px solid rgba(0,212,255,0.5)"
                        : "1px solid rgba(255,255,255,0.08)",
                      transition: "all 0.2s",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              style={{
                marginTop: 20,
                width: "100%",
                padding: "13px",
                background: loading || !prompt.trim()
                  ? "rgba(255,255,255,0.08)"
                  : "linear-gradient(135deg, #00d4ff, #9b59ff)",
                color: loading || !prompt.trim() ? "#4a5568" : "#fff",
                border: "none",
                borderRadius: 10,
                fontFamily: "Orbitron, monospace",
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "1px",
                cursor: loading || !prompt.trim() ? "not-allowed" : "pointer",
                transition: "all 0.2s",
              }}
            >
              {loading ? "⚡ GENERATING CITY..." : "🏙️ GENERATE CITY"}
            </button>
            <p style={{ textAlign: "center", color: "#4a5568", fontSize: "0.75rem", marginTop: 8, fontFamily: "Exo 2, sans-serif" }}>
              Ctrl+Enter to generate
            </p>
          </div>

          {/* Example Prompts */}
          <div style={{ marginBottom: 16 }}>
            <p style={{
              color: "#4a5568",
              fontSize: "0.72rem",
              letterSpacing: "1.5px",
              marginBottom: 8,
              fontFamily: "Orbitron, monospace",
            }}>
              EXAMPLE PROMPTS:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {EXAMPLE_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(p)}
                  style={{
                    textAlign: "left",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 8,
                    padding: "9px 14px",
                    color: "#8892b0",
                    cursor: "pointer",
                    fontFamily: "Exo 2, sans-serif",
                    fontSize: "0.83rem",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
                    e.currentTarget.style.color = "#00d4ff";
                    e.currentTarget.style.background = "rgba(0,212,255,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                    e.currentTarget.style.color = "#8892b0";
                    e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  }}
                >
                  → {p}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              background: "rgba(255,60,60,0.08)",
              border: "1px solid rgba(255,60,60,0.3)",
              borderRadius: 10,
              padding: "12px 16px",
              color: "#ff8888",
              fontSize: "0.87rem",
              fontFamily: "Exo 2, sans-serif",
              marginBottom: 16,
            }}>
              ❌ {error}
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div style={{
              background: "rgba(0,212,255,0.04)",
              border: "1px solid rgba(0,212,255,0.15)",
              borderRadius: 16,
              padding: "40px 24px",
              textAlign: "center",
              animation: "fadeIn 0.3s ease",
            }}>
              <div style={{
                width: 44,
                height: 44,
                border: "3px solid rgba(255,255,255,0.08)",
                borderTopColor: "#00d4ff",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 20px",
              }} />
              <p style={{
                color: "#00d4ff",
                fontFamily: "Orbitron, monospace",
                fontSize: "0.8rem",
                letterSpacing: "2px",
                marginBottom: 8,
              }}>
                AI IS BUILDING YOUR CITY
              </p>
              <p style={{ color: "#8892b0", fontSize: "0.8rem", fontFamily: "Exo 2, sans-serif" }}>
                DALL-E 3 is generating your unique city... (~15–30 sec)
              </p>
            </div>
          )}

          {/* Generated Image Result */}
          {imageUrl && !loading && (
            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(0,212,255,0.25)",
              borderRadius: 16,
              overflow: "hidden",
              animation: "fadeIn 0.5s ease",
            }}>
              <img
                src={getProxyImageUrl(imageUrl)}
                alt="AI-generated futuristic city"
                crossOrigin="anonymous"
                style={{ width: "100%", display: "block" }}
              />
              {/* Image Actions */}
              <div style={{
                padding: "14px 18px",
                display: "flex",
                gap: 10,
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}>
                <p style={{
                  color: "#8892b0",
                  fontSize: "0.8rem",
                  fontFamily: "Exo 2, sans-serif",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                }}>
                  {prompt}
                </p>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <button
                    onClick={handleDownload}
                    style={{
                      background: "transparent",
                      color: "#00d4ff",
                      border: "1px solid rgba(0,212,255,0.4)",
                      padding: "8px 18px",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontFamily: "Exo 2, sans-serif",
                      fontSize: "0.82rem",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,212,255,0.1)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    ↓ Download
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving || saved}
                    style={{
                      background: saved ? "rgba(0,255,136,0.15)" : "rgba(0,212,255,0.15)",
                      color: saved ? "#00ff88" : "#00d4ff",
                      border: saved
                        ? "1px solid rgba(0,255,136,0.4)"
                        : "1px solid rgba(0,212,255,0.4)",
                      padding: "8px 18px",
                      borderRadius: 8,
                      cursor: saving || saved ? "not-allowed" : "pointer",
                      fontFamily: "Exo 2, sans-serif",
                      fontSize: "0.82rem",
                      transition: "all 0.2s",
                    }}
                  >
                    {saved ? "✓ Saved!" : saving ? "Saving..." : "💾 Save"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── RIGHT COLUMN: ChatBot ── */}
        <div style={{ height: 640, position: "sticky", top: 80 }}>
          <ChatBot currentPrompt={lastPrompt} />
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @media (max-width: 900px) {
          /* Stack columns on mobile */
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

// ── Landing Page ──────────────────────────────
import React, { useEffect, useRef } from "react";

const CITY_STYLES = [
  { icon: "🌿", name: "Eco-Smart", desc: "Solar-powered green cities" },
  { icon: "⚡", name: "Cyberpunk", desc: "Neon-lit mega structures" },
  { icon: "🔬", name: "Bio-Tech", desc: "Living organic architecture" },
  { icon: "🛸", name: "Space-Age", desc: "Zero-gravity urban design" },
  { icon: "🏔️", name: "Mountain", desc: "Cliff-integrated cities" },
  { icon: "🌊", name: "Aqua-City", desc: "Floating ocean metropolis" },
];

const LandingPage = ({ onNavigate }) => {
  const canvasRef = useRef(null);

  // ── Particle Background Animation ───────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.6 + 0.1,
      color: Math.random() > 0.5 ? "#00d4ff" : "#9b59ff",
    }));

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Particle canvas background */}
      <canvas ref={canvasRef} style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Hero Section */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px 40px",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(0,212,255,0.1)",
          border: "1px solid rgba(0,212,255,0.3)",
          borderRadius: 30,
          padding: "6px 18px",
          marginBottom: 32,
          animation: "fadeIn 0.6s ease",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff88", display: "inline-block" }} />
          <span style={{ fontSize: "0.8rem", color: "#00d4ff", fontFamily: "Exo 2, sans-serif", letterSpacing: 1 }}>
            POWERED BY DALL-E 3 + GPT-4
          </span>
        </div>

        {/* Main Title */}
        <h1 style={{
          fontFamily: "Orbitron, monospace",
          fontSize: "clamp(2.2rem, 6vw, 5rem)",
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: 24,
          animation: "fadeIn 0.8s ease 0.1s both",
        }}>
          <span style={{ color: "#f0f4ff" }}>AI FUTURE</span>
          <br />
          <span style={{
            background: "linear-gradient(135deg, #00d4ff, #9b59ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            CITY DESIGNER
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{
          color: "#8892b0",
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          maxWidth: 600,
          marginBottom: 40,
          fontFamily: "Exo 2, sans-serif",
          lineHeight: 1.8,
          animation: "fadeIn 0.8s ease 0.2s both",
        }}>
          Type a city concept. Watch AI build it in seconds.
          <br />
          Chat with your personal urban planning AI expert.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeIn 0.8s ease 0.3s both",
        }}>
          <button
            onClick={() => onNavigate("dashboard")}
            style={{
              background: "linear-gradient(135deg, #00d4ff, #9b59ff)",
              color: "#fff",
              border: "none",
              padding: "14px 36px",
              borderRadius: 12,
              fontFamily: "Orbitron, monospace",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "1px",
              transition: "all 0.2s ease",
              boxShadow: "0 4px 24px rgba(0,212,255,0.3)",
            }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(0,212,255,0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 24px rgba(0,212,255,0.3)"; }}
          >
            🏙️ START DESIGNING
          </button>
          <button
            onClick={() => onNavigate("gallery")}
            style={{
              background: "transparent",
              color: "#00d4ff",
              border: "1px solid rgba(0,212,255,0.4)",
              padding: "14px 36px",
              borderRadius: 12,
              fontFamily: "Exo 2, sans-serif",
              fontSize: "0.9rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.target.style.background = "rgba(0,212,255,0.1)"; }}
            onMouseLeave={(e) => { e.target.style.background = "transparent"; }}
          >
            View Gallery →
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex",
          gap: 48,
          marginTop: 64,
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeIn 0.8s ease 0.4s both",
        }}>
          {[
            { number: "DALL-E 3", label: "Image AI" },
            { number: "GPT-4", label: "Chat AI" },
            { number: "∞", label: "City Styles" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "Orbitron, monospace",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#00d4ff",
              }}>
                {stat.number}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#8892b0", marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* City Styles Section */}
      <section style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <h2 style={{
          textAlign: "center",
          fontFamily: "Orbitron, monospace",
          fontSize: "clamp(1.4rem, 3vw, 2rem)",
          marginBottom: 48,
          color: "#f0f4ff",
        }}>
          EXPLORE CITY STYLES
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
          maxWidth: 900,
          margin: "0 auto",
        }}>
          {CITY_STYLES.map((style, i) => (
            <div
              key={i}
              onClick={() => onNavigate("dashboard")}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: "24px 20px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = "1px solid rgba(0,212,255,0.4)";
                e.currentTarget.style.background = "rgba(0,212,255,0.05)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.transform = "none";
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>{style.icon}</div>
              <div style={{ fontFamily: "Orbitron, monospace", fontSize: "0.8rem", color: "#00d4ff", marginBottom: 6 }}>
                {style.name}
              </div>
              <div style={{ fontSize: "0.78rem", color: "#8892b0" }}>{style.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;

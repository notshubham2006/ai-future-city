// ── ChatBot Component ────────────────────────
// AI-powered urban planning chatbot panel

import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import { sendChatMessage } from "../services/api";

// Pre-built suggestion questions
const SUGGESTIONS = [
  "What makes a city sustainable?",
  "Explain smart city technology",
  "How does vertical farming work in cities?",
  "What is a 15-minute city concept?",
];

const WELCOME_MESSAGE = {
  role: "assistant",
  content:
    "Hello! I'm **UrbanAI** 🏙️ Your futuristic city planning expert. Ask me anything about sustainable design, smart infrastructure, or the city you just generated!",
};

const ChatBot = ({ currentPrompt }) => {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const lastPromptRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // When a city is generated, prompt the bot to analyze it
  // Use a ref to prevent duplicate triggers
  useEffect(() => {
    if (currentPrompt && currentPrompt !== lastPromptRef.current) {
      lastPromptRef.current = currentPrompt;
      const autoMsg = `Analyze this city concept for me: "${currentPrompt}"`;
      handleSendMessage(autoMsg);
    }
  }, [currentPrompt]);

  const handleSendMessage = useCallback(
    async (overrideMsg) => {
      const messageText =
        typeof overrideMsg === "string" ? overrideMsg : input.trim();
      if (!messageText || loading) return;

      setError(null);
      const userMessage = { role: "user", content: messageText };

      // Build history to send — exclude the initial welcome message
      // Only send actual conversation messages (user + assistant exchanges)
      const conversationHistory = [...messages, userMessage].filter(
        (_, idx) => idx !== 0 || messages[0]?.role === "user"
      );

      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setLoading(true);

      try {
        const { data } = await sendChatMessage(
          messageText,
          // Send only real conversation turns (skip the hardcoded welcome)
          messages.slice(1)
        );

        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: data.reply },
          ]);
        } else {
          throw new Error("Empty response from AI");
        }
      } catch (err) {
        const errMsg =
          err.response?.data?.error ||
          err.message ||
          "Connection failed. Is the backend running?";
        setError(errMsg);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `⚠️ ${errMsg}`,
            isError: true,
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading, messages]
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    lastPromptRef.current = null;
    inputRef.current?.focus();
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.onlineDot} />
          <span style={styles.headerTitle}>URBAN AI</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.headerSubtitle}>Urban Planning Expert</span>
          {messages.length > 1 && (
            <button
              onClick={handleClearChat}
              style={styles.clearBtn}
              title="Clear conversation"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div style={styles.messagesArea}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              animation: "chatFadeIn 0.3s ease forwards",
            }}
          >
            {msg.role !== "user" && (
              <div style={styles.avatarContainer}>
                <span style={styles.avatar}>🤖</span>
              </div>
            )}
            <div
              style={{
                ...styles.messageBubble,
                ...(msg.role === "user"
                  ? styles.userBubble
                  : msg.isError
                  ? styles.errorBubble
                  : styles.assistantBubble),
              }}
            >
              {msg.role === "user" ? (
                <span>{msg.content}</span>
              ) : (
                <div style={styles.markdownContainer}>
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p style={styles.mdParagraph}>{children}</p>
                      ),
                      strong: ({ children }) => (
                        <strong style={styles.mdBold}>{children}</strong>
                      ),
                      em: ({ children }) => (
                        <em style={styles.mdItalic}>{children}</em>
                      ),
                      ul: ({ children }) => (
                        <ul style={styles.mdList}>{children}</ul>
                      ),
                      ol: ({ children }) => (
                        <ol style={styles.mdOrderedList}>{children}</ol>
                      ),
                      li: ({ children }) => (
                        <li style={styles.mdListItem}>{children}</li>
                      ),
                      h1: ({ children }) => (
                        <h3 style={styles.mdHeading}>{children}</h3>
                      ),
                      h2: ({ children }) => (
                        <h3 style={styles.mdHeading}>{children}</h3>
                      ),
                      h3: ({ children }) => (
                        <h3 style={styles.mdHeading}>{children}</h3>
                      ),
                      code: ({ inline, children }) =>
                        inline ? (
                          <code style={styles.mdInlineCode}>{children}</code>
                        ) : (
                          <pre style={styles.mdCodeBlock}>
                            <code>{children}</code>
                          </pre>
                        ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={styles.mdLink}
                        >
                          {children}
                        </a>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote style={styles.mdBlockquote}>
                          {children}
                        </blockquote>
                      ),
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {loading && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              animation: "chatFadeIn 0.3s ease forwards",
            }}
          >
            <div style={styles.avatarContainer}>
              <span style={styles.avatar}>🤖</span>
            </div>
            <div style={styles.typingIndicator}>
              <div style={styles.typingDots}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.typingDot,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
              <span style={styles.typingText}>UrbanAI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions — show when conversation is fresh */}
      {messages.length <= 2 && !loading && (
        <div style={styles.suggestionsWrap}>
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(s)}
              style={styles.suggestionBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.15)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(0,212,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(0,212,255,0.2)";
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input Area */}
      <div style={styles.inputArea}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about urban planning..."
          disabled={loading}
          rows={1}
          style={styles.textarea}
          onFocus={(e) =>
            (e.target.style.borderColor = "rgba(0,212,255,0.5)")
          }
          onBlur={(e) =>
            (e.target.style.borderColor = "rgba(255,255,255,0.1)")
          }
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          style={{
            ...styles.sendBtn,
            opacity: loading || !input.trim() ? 0.4 : 1,
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
          }}
        >
          {/* Send arrow SVG */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes chatBounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes chatPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes chatFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// ── Styles ────────────────────────────────────
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    background: "rgba(255,255,255,0.02)",
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.08)",
    overflow: "hidden",
  },
  header: {
    padding: "14px 18px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(0,212,255,0.05)",
    flexShrink: 0,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  onlineDot: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: "#00ff88",
    boxShadow: "0 0 8px #00ff88",
    animation: "chatPulse 2s infinite",
  },
  headerTitle: {
    fontFamily: "Orbitron, monospace",
    fontSize: "0.78rem",
    color: "#00d4ff",
    letterSpacing: 1,
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  headerSubtitle: {
    fontSize: "0.72rem",
    color: "#8892b0",
  },
  clearBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#8892b0",
    width: 26,
    height: 26,
    borderRadius: 6,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.7rem",
    transition: "all 0.2s",
  },
  messagesArea: {
    flex: 1,
    overflowY: "auto",
    padding: "14px 14px 8px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  avatarContainer: {
    flexShrink: 0,
    marginRight: 8,
    marginTop: 2,
  },
  avatar: {
    fontSize: "1.1rem",
  },
  messageBubble: {
    maxWidth: "82%",
    padding: "10px 14px",
    fontSize: "0.86rem",
    lineHeight: 1.6,
    fontFamily: "Exo 2, sans-serif",
  },
  userBubble: {
    borderRadius: "16px 16px 4px 16px",
    background:
      "linear-gradient(135deg, rgba(0,212,255,0.18), rgba(155,89,255,0.18))",
    border: "1px solid rgba(0,212,255,0.25)",
    color: "#f0f4ff",
  },
  assistantBubble: {
    borderRadius: "4px 16px 16px 16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#e0e6f0",
  },
  errorBubble: {
    borderRadius: "4px 16px 16px 16px",
    background: "rgba(255,60,60,0.06)",
    border: "1px solid rgba(255,60,60,0.2)",
    color: "#ff9999",
  },
  typingIndicator: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "4px 16px 16px 16px",
  },
  typingDots: {
    display: "flex",
    gap: 4,
  },
  typingDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#00d4ff",
    animation: "chatBounce 1s ease infinite",
  },
  typingText: {
    fontSize: "0.75rem",
    color: "#8892b0",
    fontFamily: "Exo 2, sans-serif",
    fontStyle: "italic",
  },
  suggestionsWrap: {
    padding: "0 14px 8px",
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    flexShrink: 0,
  },
  suggestionBtn: {
    background: "rgba(0,212,255,0.08)",
    color: "#00d4ff",
    border: "1px solid rgba(0,212,255,0.2)",
    padding: "5px 12px",
    borderRadius: 20,
    fontSize: "0.73rem",
    cursor: "pointer",
    fontFamily: "Exo 2, sans-serif",
    transition: "all 0.2s",
  },
  inputArea: {
    padding: "10px 14px 12px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    gap: 8,
    flexShrink: 0,
  },
  textarea: {
    flex: 1,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#f0f4ff",
    padding: "10px 14px",
    borderRadius: 10,
    fontFamily: "Exo 2, sans-serif",
    fontSize: "0.86rem",
    outline: "none",
    resize: "none",
    lineHeight: 1.5,
    transition: "border-color 0.2s",
  },
  sendBtn: {
    background: "linear-gradient(135deg, #00d4ff, #9b59ff)",
    border: "none",
    borderRadius: 10,
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    alignSelf: "flex-end",
    transition: "all 0.2s",
  },
  // ── Markdown styles ──
  markdownContainer: {
    overflow: "hidden",
    wordBreak: "break-word",
  },
  mdParagraph: {
    margin: "0 0 8px 0",
    lineHeight: 1.65,
  },
  mdBold: {
    color: "#00d4ff",
    fontWeight: 600,
  },
  mdItalic: {
    color: "#b0b8d0",
  },
  mdList: {
    margin: "4px 0 8px 0",
    paddingLeft: 20,
  },
  mdOrderedList: {
    margin: "4px 0 8px 0",
    paddingLeft: 20,
  },
  mdListItem: {
    marginBottom: 3,
    lineHeight: 1.55,
  },
  mdHeading: {
    fontFamily: "Orbitron, monospace",
    fontSize: "0.82rem",
    color: "#00d4ff",
    margin: "10px 0 6px 0",
    letterSpacing: "0.5px",
  },
  mdInlineCode: {
    background: "rgba(0,212,255,0.1)",
    color: "#00d4ff",
    padding: "2px 6px",
    borderRadius: 4,
    fontSize: "0.82rem",
    fontFamily: "monospace",
  },
  mdCodeBlock: {
    background: "rgba(0,0,0,0.3)",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "10px 14px",
    borderRadius: 8,
    overflowX: "auto",
    fontSize: "0.8rem",
    fontFamily: "monospace",
    color: "#c8d0e0",
    margin: "6px 0 8px 0",
    lineHeight: 1.5,
  },
  mdLink: {
    color: "#9b59ff",
    textDecoration: "underline",
    textDecorationColor: "rgba(155,89,255,0.4)",
  },
  mdBlockquote: {
    borderLeft: "3px solid rgba(0,212,255,0.4)",
    paddingLeft: 12,
    margin: "6px 0 8px 0",
    color: "#a0a8c0",
    fontStyle: "italic",
  },
};

export default ChatBot;

// ── Chat Controller (Gemini) ─────────────────
// Urban planning chatbot using Google Gemini API (FREE)

const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// System prompt — makes Gemini act as an urban planning expert
const SYSTEM_PROMPT = `
You are UrbanAI, an expert urban planning consultant and futuristic city designer.
You have deep knowledge in:
- Sustainable city design and green architecture
- Smart city technology (IoT, AI infrastructure, autonomous transport)
- Urban mobility (hyperloop, drone networks, electric public transit)
- Environmental sustainability (solar cities, vertical forests, zero-waste systems)
- Social equity in urban planning
- Cyberpunk, utopian, and neo-futuristic city concepts
- Real-world case studies: Singapore, Dubai, Tokyo, Copenhagen

Your responses are:
- Engaging and enthusiastic about the future of cities
- Clear and educational, explaining technical concepts simply
- Always referencing real-world examples when possible
- Concise but detailed (2-4 paragraphs max)
- Formatted with markdown: use **bold** for emphasis, bullet points for lists, and headings when appropriate

If the user shares a city concept, analyze it and provide urban planning insights.
`.trim();

// ── POST /api/chat ───────────────────────────
const chat = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({ error: "Message is required" });
    }

    // Use Gemini 2.5 Flash — fast and free
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build chat history in Gemini format
    // Gemini uses "user" and "model" roles (not "assistant")
    // Gemini requires: history starts with "user" and roles strictly alternate
    const geminiHistory = buildGeminiHistory(history || []);

    // Start chat session with sanitized history
    const chatSession = model.startChat({ history: geminiHistory });

    console.log("💬 Gemini chat:", message.substring(0, 60));

    // Send message and get response
    const result = await chatSession.sendMessage(message.trim());
    const reply = result.response.text();

    res.status(200).json({ success: true, reply });

  } catch (err) {
    console.error("❌ Gemini chat error:", err.message);

    if (err.message?.includes("API_KEY") || err.message?.includes("API key")) {
      return res.status(401).json({ error: "Invalid Gemini API key. Check your .env file." });
    }
    if (err.message?.includes("quota") || err.message?.includes("429") || err.message?.includes("RATE_LIMIT")) {
      return res.status(429).json({ error: "Rate limit reached. Please wait a moment and try again." });
    }
    if (err.message?.includes("SAFETY")) {
      return res.status(400).json({ error: "The response was blocked by safety filters. Try rephrasing your question." });
    }

    res.status(500).json({ error: "Chat failed. Please try again." });
  }
};

/**
 * Build a clean Gemini-compatible history array.
 * Rules:
 *  1. Map "assistant" role → "model"
 *  2. Skip any messages without content
 *  3. Ensure the first message is from "user" (drop leading "model" messages)
 *  4. Ensure roles strictly alternate (merge consecutive same-role messages)
 *  5. Ensure history ends with "model" (Gemini expects next message to be from user)
 *  6. Limit history to last 20 messages to avoid token limits
 */
function buildGeminiHistory(history) {
  if (!Array.isArray(history) || history.length === 0) return [];

  // Step 1 & 2: Map roles and filter empty messages
  const mapped = history
    .filter((msg) => msg.content && msg.content.trim() !== "")
    .map((msg) => ({
      role: msg.role === "assistant" ? "model" : msg.role === "user" ? "user" : "user",
      parts: [{ text: msg.content.trim() }],
    }));

  // Step 3: Drop leading "model" messages — Gemini requires starting with "user"
  const firstUserIdx = mapped.findIndex((m) => m.role === "user");
  if (firstUserIdx === -1) return []; // No user messages at all
  const trimmed = mapped.slice(firstUserIdx);

  // Step 4: Ensure strict alternation — merge consecutive same-role messages
  const alternating = [];
  for (const msg of trimmed) {
    if (alternating.length === 0) {
      alternating.push(msg);
      continue;
    }
    const last = alternating[alternating.length - 1];
    if (last.role === msg.role) {
      // Merge into the previous message
      last.parts[0].text += "\n\n" + msg.parts[0].text;
    } else {
      alternating.push(msg);
    }
  }

  // Step 5: Ensure history ends with "model" (so the next sendMessage is from user)
  if (alternating.length > 0 && alternating[alternating.length - 1].role === "user") {
    alternating.pop(); // Remove trailing user message — it'll be sent via sendMessage
  }

  // Step 6: Limit to last 20 entries (must still start with "user")
  let limited = alternating.slice(-20);
  if (limited.length > 0 && limited[0].role !== "user") {
    limited = limited.slice(1);
  }

  return limited;
}

module.exports = { chat };

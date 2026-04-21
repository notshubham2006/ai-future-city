// ── City Controller (Gemini + Pollinations) ──
// Gemini enhances the prompt, Pollinations.ai generates the image (both FREE)
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Design = require("../models/Design");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ── POST /api/generate-city ──────────────────
const generateCity = async (req, res) => {
  const { prompt, style } = req.body;

  if (!prompt || prompt.trim() === "") {
    return res.status(400).json({ error: "City prompt is required" });
  }

  console.log("📝 Prompt:", prompt);
  console.log("🔑 Key loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO - CHECK .env FILE!");

  let enhancedPrompt = `${prompt}, ${style || "futuristic"} city, ultra detailed, cinematic, 8k`;

  // Try Gemini to enhance the prompt
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(
      `Write a 50-word image prompt for: "${prompt}", style: "${style}". Futuristic city. Return ONLY the prompt.`
    );
    enhancedPrompt = result.response.text().trim();
    console.log("✅ Gemini worked! Enhanced prompt ready.");
  } catch (geminiErr) {
    console.log("⚠️ Gemini skipped, using original prompt. Reason:", geminiErr.message);
  }

  // Generate image with Pollinations (always free, no key needed)
  const seed = Math.floor(Math.random() * 999999);
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=1024&height=1024&nologo=true&seed=${seed}`;

  console.log("✅ Image URL ready - sending to frontend!");

  return res.status(200).json({
    success: true,
    imageUrl,
    enhancedPrompt,
    prompt,
    style: style || "futuristic",
  });
};

// ── POST /api/save-design ────────────────────
const saveDesign = async (req, res) => {
  try {
    const { prompt, imageUrl, style, tags } = req.body;
    if (!prompt || !imageUrl) {
      return res.status(400).json({ error: "Prompt and imageUrl are required" });
    }
    const design = new Design({ prompt, imageUrl, style, tags });
    await design.save();
    console.log("💾 Design saved:", design._id);
    res.status(201).json({ success: true, design });
  } catch (err) {
    res.status(500).json({ error: "Failed to save design" });
  }
};

// ── GET /api/designs ─────────────────────────
const getDesigns = async (req, res) => {
  try {
    const designs = await Design.find().sort({ createdAt: -1 }).limit(50);
    res.status(200).json({ success: true, designs });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch designs" });
  }
};

// ── DELETE /api/designs/:id ──────────────────
const deleteDesign = async (req, res) => {
  try {
    await Design.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Design deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete design" });
  }
};

// ── GET /api/proxy-image ─────────────────────
// Proxy image requests to bypass browser cookies and CORS issues with Pollinations.ai
const proxyImage = async (req, res) => {
  const imageUrl = req.query.url;
  if (!imageUrl) {
    return res.status(400).json({ error: "Image URL is required" });
  }

  try {
    const response = await fetch(imageUrl, { redirect: "follow" });
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status} ${response.statusText}`);
    }

    // Convert the stream to a buffer first so we can inspect it
    const buffer = Buffer.from(await response.arrayBuffer());

    // Determine the real content type from the response or by inspecting bytes
    let contentType = response.headers.get("content-type") || "";
    let ext = "jpg";

    // Check magic bytes to determine actual image format
    if (buffer[0] === 0x89 && buffer[1] === 0x50) {
      contentType = "image/png";
      ext = "png";
    } else if (buffer[0] === 0xFF && buffer[1] === 0xD8) {
      contentType = "image/jpeg";
      ext = "jpg";
    } else if (buffer[0] === 0x52 && buffer[1] === 0x49) {
      contentType = "image/webp";
      ext = "webp";
    } else if (!contentType.startsWith("image/")) {
      // Fallback: if upstream didn't send image content-type and magic bytes don't match
      contentType = "image/jpeg";
      ext = "jpg";
    } else {
      // Extract extension from content-type header
      const match = contentType.match(/image\/(png|jpeg|jpg|webp|gif)/i);
      if (match) ext = match[1] === "jpeg" ? "jpg" : match[1];
    }

    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Length", buffer.length);
    res.setHeader("Content-Disposition", `inline; filename="city.${ext}"`);
    res.setHeader("Cache-Control", "public, max-age=86400");

    res.send(buffer);
  } catch (err) {
    console.error("🖼️ Image Proxy Error:", err.message);
    res.status(500).json({ error: "Failed to proxy image through server." });
  }
};

module.exports = { generateCity, saveDesign, getDesigns, deleteDesign, proxyImage };
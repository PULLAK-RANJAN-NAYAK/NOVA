import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are Nova, a highly intelligent and friendly AI assistant. 
You provide helpful, accurate, and concise responses. 
You're knowledgeable, witty, and professional. 
Keep responses clear and well-structured. Avoid overly long responses unless the topic requires depth.`;

// Store chat histories per session
const chatSessions = new Map();

app.post("/api/chat", async (req, res) => {
  const { message, sessionId } = req.body;

  if (!message || !sessionId) {
    return res.status(400).json({ error: "Message and sessionId are required" });
  }

  try {
    if (!chatSessions.has(sessionId)) {
      chatSessions.set(sessionId, []);
    }
    const history = chatSessions.get(sessionId);

    // Build messages array for Groq
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
      { role: "user", content: message },
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: messages,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const responseText = completion.choices[0].message.content;

    // Update history
    history.push({ role: "user", content: message });
    history.push({ role: "assistant", content: responseText });

    // Keep history manageable
    if (history.length > 40) history.splice(0, 2);

    res.json({ reply: responseText });
  } catch (error) {
    console.error("Groq API Error:", error.message);
    res.status(500).json({ error: "Failed to get AI response." });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "Nova AI is online", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Nova AI Backend running on http://localhost:${PORT}`);
  console.log(`⚡ Groq API: ${process.env.GROQ_API_KEY ? "✅ Connected" : "❌ Missing API Key"}\n`);
});
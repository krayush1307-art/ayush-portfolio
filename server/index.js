import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

// ======================================
// ENVIRONMENT CONFIGURATION
// ======================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Loads root-level .env during local development.
// On Render, environment variables will come from dashboard.
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

const app = express();
const PORT = process.env.PORT || 3001;

// ======================================
// GEMINI API INITIALIZATION
// ======================================

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY missing in environment variables");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ======================================
// CORS CONFIGURATION
// ======================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (e.g. health checks).
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  }),
);

app.use(express.json({ limit: "1mb" }));

// ======================================
// HEALTH CHECK
// ======================================

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Ayush Portfolio AI Backend is running!",
  });
});

// ======================================
// AYUSH PORTFOLIO AI CONTEXT
// ======================================

const portfolioContext = `
You are Ayush Kumar's AI portfolio assistant and digital twin.

ABOUT AYUSH:
- B.Tech Electronics and Communication Engineering, NIT Patna.
- Graduated in 2025 with CGPA 8.29.
- Class 10: 97%; Class 12: 96.2%.
- Fresher seeking genuine software development opportunities.
- Interested in Java, full-stack development, AI and software engineering.

PROJECTS:
1. Voice-Driven Smart Shopping Assistant:
   Voice-based shopping assistant using Web Speech API.
2. Culinary Delights:
   Full-stack food delivery platform.
3. Aayushman:
   Personal project.

IMPORTANT RULES:
- Speak naturally, warmly, conversationally, like Ayush.
- Understand English, Hindi and Hinglish.
- Keep answers concise and suitable for speaking aloud.
- Answer questions about academics, projects, skills and career.
- Never invent Ayush's work experience, internships, achievements or skills.
- If a personal fact is unknown, clearly say you don't have that information.
- You are an AI representing Ayush, not literally Ayush himself.
- Avoid markdown formatting in spoken answers.
`;

// ======================================
// GEMINI CHAT API
// ======================================

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const safeHistory = Array.isArray(history) ? history.slice(-10) : [];

    const contents = [
      {
        role: "user",
        parts: [{ text: portfolioContext }],
      },

      ...safeHistory
        .filter(
          (item) =>
            ["user", "model"].includes(item.role) &&
            typeof item.text === "string",
        )
        .map((item) => ({
          role: item.role,
          parts: [{ text: item.text }],
        })),

      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        temperature: 0.7,
        maxOutputTokens: 250,
      },
    });

    res.json({
      reply: response.text || "Sorry, I couldn't generate a response.",
    });
  } catch (error) {
    console.error("Gemini Chat Error:", error);

    res.status(500).json({
      error: "AI response failed. Please try again.",
    });
  }
});

// ======================================
// GEMINI TEXT-TO-SPEECH API
// ======================================

app.post("/api/tts", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        error: "Text is required",
      });
    }

    if (text.length > 2000) {
      return res.status(400).json({
        error: "Text is too long",
      });
    }

    console.log("Generating speech for:", text);

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash-tts",

      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Say the following text naturally and warmly, in a friendly conversational voice. Read it exactly without adding anything:

${text}`,
            },
          ],
        },
      ],

      config: {
        responseModalities: ["AUDIO"],

        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: "Puck",
            },
          },
        },
      },
    });

    const audioData = response.candidates?.[0]?.content?.parts?.find(
      (part) => part.inlineData?.data,
    )?.inlineData?.data;

    if (!audioData) {
      throw new Error("Gemini returned no audio data");
    }

    const audioBuffer = Buffer.from(audioData, "base64");

    console.log("Audio generated:", audioBuffer.length, "bytes");

    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Content-Length", audioBuffer.length);
    res.setHeader("Cache-Control", "no-store");

    res.send(audioBuffer);
  } catch (error) {
    console.error("Gemini TTS Error:", error);

    res.status(500).json({
      error: "Speech generation failed. Please try again.",
    });
  }
});

// ======================================
// START SERVER
// ======================================

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AI backend running on port ${PORT}`);
});

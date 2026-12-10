import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ALLOWED_VOICES = new Set(["Puck", "Charon", "Kore", "Fenrir", "Zephyr"]);

function extractApiErrorMessage(err: unknown): { status: number; message: string } {
  if (err && typeof err === "object") {
    const anyErr = err as { status?: number; message?: string };
    const msg = anyErr.message || "Unexpected error while calling Gemini API.";
    const status = typeof anyErr.status === "number" ? anyErr.status : 500;
    if (status === 403 || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
      return {
        status: status === 403 ? 403 : 400,
        message: "Gemini API key is missing or invalid. Please check your key in Settings > Secrets.",
      };
    }
    if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
      return {
        status: 429,
        message: "Gemini API quota exceeded. Try again shortly or verify your billing tier in Settings > Secrets.",
      };
    }
    return { status, message: msg };
  }
  return { status: 500, message: "Failed to process Gemini API request." };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.post("/api/tts", async (req, res) => {
    try {
      const { text, voiceName, style, useVoiceDesign } = req.body as {
        text?: string;
        voiceName?: string;
        style?: string;
        useVoiceDesign?: boolean;
      };

      if (!text || typeof text !== "string" || !text.trim()) {
        res.status(400).json({ error: "Voice-over script text is required." });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(400).json({
          error: "GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.",
        });
        return;
      }

      const selectedVoice = voiceName && ALLOWED_VOICES.has(voiceName) ? voiceName : "Charon";
      const deliveryStyle =
        typeof style === "string" && style.trim()
          ? style.trim()
          : "Authoritative historical documentary narrator, measured cadence, crisp articulation, subtle dramatic pause before key numbers.";

      const model = useVoiceDesign ? "gemini-3.8-flash-tts" : "gemini-3.8-flash-lite-tts";

      const response = await ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [
              {
                text: text.trim(),
                speechMetadata: {
                  style: deliveryStyle,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoice },
            },
          },
        },
      });

      const audioPart = response.candidates?.[0]?.content?.parts?.find(
        (part) => part.inlineData?.data
      );
      const base64Audio = audioPart?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: "No audio data was returned by the speech model." });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: audioPart?.inlineData?.mimeType || "audio/wav",
        model,
        voiceName: selectedVoice,
      });
    } catch (err) {
      const { status, message } = extractApiErrorMessage(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/script/adapt", async (req, res) => {
    try {
      const { lines, preset } = req.body as {
        lines?: string[];
        preset?: "tight-hook" | "cinema-trailer" | "engineering-focus";
      };

      if (!Array.isArray(lines) || lines.length === 0) {
        res.status(400).json({ error: "Script lines array is required." });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(400).json({
          error: "GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.",
        });
        return;
      }

      const presetInstruction =
        preset === "tight-hook"
          ? "Tighten the voice-over script for a punchy 28-second short-form video while preserving every historical fact (5,000 years old, 25-ton sarsens, 30 stones in 33 m ring, woodworking mortise-and-tenon lintels, smaller bluestones from Wales 240 km away, no iron tools, 7 m tallest trilithon, summer solstice sunrise over Heel Stone, winter solstice sunset between tallest stones, 1,500 years of building)."
          : preset === "cinema-trailer"
          ? "Rewrite the script in a dramatic theatrical documentary cadence suitable for slow-motion Salisbury Plain solstice visuals, preserving all Stonehenge archaeological facts accurately."
          : "Rewrite the script to emphasize prehistoric engineering and archaeoastronomy (mortise-and-tenon stone joints, timber sledges and ropes, 240 km Welsh bluestone transport, 33 m ring geometry, summer/winter solstice axis) while keeping the 5,000-year continuity intact.";

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Original voice-over script lines:\n${lines
          .map((l, idx) => `${idx + 1}. ${l}`)
          .join("\n")}\n\nTask: ${presetInstruction}\nReturn 9 to 11 concise spoken lines plus a short visual cue and narrator direction for each beat.`,
        config: {
          systemInstruction:
            "You are a seasoned documentary voice-over director and archaeological script editor. Produce crisp, speakable English sentences with natural rhythm and accurate facts about Stonehenge.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              beats: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING, description: "Spoken voice-over line." },
                    visualCue: {
                      type: Type.STRING,
                      description: "Short 3-6 word camera or animation cue.",
                    },
                    deliveryNote: {
                      type: Type.STRING,
                      description: "Brief voice pacing instruction.",
                    },
                  },
                  required: ["text", "visualCue", "deliveryNote"],
                },
              },
            },
            required: ["beats"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim()) as {
        beats?: Array<{ text: string; visualCue: string; deliveryNote: string }>;
      };

      if (!parsed.beats || !Array.isArray(parsed.beats) || parsed.beats.length === 0) {
        res.status(502).json({ error: "Model did not return structured script beats." });
        return;
      }

      res.json({ beats: parsed.beats });
    } catch (err) {
      const { status, message } = extractApiErrorMessage(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Warwolf Studio server running on http://localhost:${PORT}`);
  });
}

startServer();

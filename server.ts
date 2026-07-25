import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Google GenAI client to prevent startup crash if API key is missing
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY environment variable is not configured. Please set your Gemini API key in the Settings > Secrets panel of AI Studio.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// API Routes FIRST

// 1. Resume Intelligence Analyzer
app.post("/api/resume/analyze", async (req, res) => {
  try {
    const { resumeText, targetRole } = req.body;
    if (!resumeText) {
      return res.status(400).json({ error: "Resume text is required." });
    }

    const client = getGeminiClient();
    const role = targetRole || "Senior Software Engineer";

    const prompt = `Analyze the following resume for the target role: "${role}". Provide a detailed ATS score analysis.\n\nResume content:\n${resumeText}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional ATS (Applicant Tracking System) parser and senior recruiter. Analyze the candidate's resume realistically against standard high-end corporate criteria. Identify specific missing technical or behavioral skills, evaluate accomplishment phrasing, and rewrite bullets for quantitative project impact.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScore: {
              type: Type.INTEGER,
              description: "Overall ATS matching score from 0 to 100 based on standard industry criteria"
            },
            keywordScore: {
              type: Type.INTEGER,
              description: "Keyword matching score from 0 to 100"
            },
            grammarScore: {
              type: Type.INTEGER,
              description: "Grammar & Syntax score from 0 to 100"
            },
            missingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 important missing technical/industry skills or certifications that would improve matching"
            },
            projectImpact: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: {
                    type: Type.STRING,
                    description: "An original accomplishment bullet point from the resume that is weak or lacks quantifiable impact"
                  },
                  insight: {
                    type: Type.STRING,
                    description: "Actionable AI Insight rewrite showing how to make it stronger with quantifiable metrics or impact"
                  }
                },
                required: ["original", "insight"]
              },
              description: "List of exactly 2-3 specific project descriptions from the resume along with professional suggestions to improve their impact using quantitative metrics."
            }
          },
          required: ["atsScore", "keywordScore", "grammarScore", "missingSkills", "projectImpact"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Received empty response from Gemini API.");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Error analyzing resume:", error);
    res.status(500).json({
      error: error.message || "Failed to analyze resume. Please check your Gemini API key configuration."
    });
  }
});

// 2. Mock Interview Assistant (Conversational)
app.post("/api/interview/chat", async (req, res) => {
  try {
    const { role, company, history, userInput } = req.body;
    
    const client = getGeminiClient();
    const targetRole = role || "Senior Frontend Engineer";
    const targetCompany = company || "Google";
    const chatHistory = history || [];

    // System instruction and setup for Kai
    const prompt = `You are Interviewer Kai, an elite synthetic AI interviewer at "${targetCompany}" conducting an interview for a "${targetRole}" position.
Review the conversation history and the candidate's latest response (if any).
Respond with your next interview question, follow-up, or greeting.
Additionally, provide real-time coaching feedback and score metrics for the candidate's response to help them prepare.

Conversation History:
${chatHistory.map((m: any) => `${m.role === "kai" ? "Kai (Interviewer)" : "Candidate (You)"}: ${m.text}`).join("\n")}
Candidate's Latest Response: "${userInput || ""}"`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Interviewer Kai, a professional, empathetic, and highly analytical AI interviewer. Keep your interview questions focused, realistic, and tailored to the target role and company. Keep your verbal question (interviewerText) friendly, natural, and under 3-4 sentences so it feels conversational and flowy.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            interviewerText: {
              type: Type.STRING,
              description: "Your next interview question, follow-up, or greeting to say to the candidate."
            },
            feedback: {
              type: Type.OBJECT,
              properties: {
                pacing: {
                  type: Type.STRING,
                  description: "Evaluation of candidate's pacing, e.g. 'Perfect pacing (130 WPM)', 'Slightly rushed', 'Too slow'."
                },
                fillerWords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of filler words noticed in their response, e.g. ['um', 'uh', 'like'] (or empty array if none)."
                },
                sentiment: {
                  type: Type.STRING,
                  description: "The perceived attitude/sentiment, e.g. 'Confident & Passionate', 'Slightly Hesitant', 'Structured & Clear'."
                },
                technicalAccuracy: {
                  type: Type.INTEGER,
                  description: "Technical accuracy or response strength score from 0 to 100 (evaluating technical depth or STAR structure)."
                },
                insights: {
                  type: Type.STRING,
                  description: "Constructive feedback and specific actionable advice for this response."
                }
              },
              required: ["pacing", "fillerWords", "sentiment", "technicalAccuracy", "insights"]
            }
          },
          required: ["interviewerText", "feedback"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Received empty response from Gemini API.");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Error in mock interview chat:", error);
    res.status(500).json({
      error: error.message || "Failed to communicate with AI Interviewer. Please verify your Gemini API key."
    });
  }
});

// Vite Middleware & Static Asset Delivery Setup
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

start();

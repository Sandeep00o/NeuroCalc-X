import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Hybrid AI endpoint
app.post("/solve", async (req, res) => {
  const { query, mode } = req.body;

  try {
    // ---- LOCAL LLM (OLLAMA) ----
    if (mode === "local") {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "mistral",
          prompt: query,
          stream: false,
        }),
      });

      const data = await response.json();
      return res.json({ result: data.response });
    }

    // ---- OPENAI GPT ----
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a precise math reasoning assistant." },
        { role: "user", content: query },
      ],
    });

    res.json({
      result: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI computation failed" });
  }
});

app.listen(3001, () => {
  console.log("🧠 AI backend running on http://localhost:3001");
});

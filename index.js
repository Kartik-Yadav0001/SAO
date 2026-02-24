import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.get("/", (req, res) => {
  res.send("SAO OpenRouter Vision Backend Running 🚀");
});

app.post("/message", async (req, res) => {
  try {
    const { questionText, optionsText, imageUrl } = req.body;

    if (!questionText && !imageUrl) {
      return res.status(400).json({ error: "No question provided" });
    }

    const messages = [
      {
        role: "system",
        content: `
You are an expert competitive exam solver.
Carefully analyze the question and options.
If an image is provided, read it carefully.
Solve internally step-by-step.
Return ONLY one uppercase letter: A, B, C, or D.
Do NOT explain.
`
      }
    ];

    if (questionText || optionsText) {
      messages.push({
        role: "user",
        content: `Question:\n${questionText || ""}\n\nOptions:\n${optionsText || ""}`
      });
    }

    if (imageUrl) {
      messages.push({
        role: "user",
        content: [
          { type: "text", text: "Solve this MCQ from the image." },
          {
            type: "image_url",
            image_url: { url: imageUrl }
          }
        ]
      });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: messages,
          temperature: 0,
          max_tokens: 5
        })
      }
    );

    const data = await response.json();

    let answer =
      data?.choices?.[0]?.message?.content?.trim() || "";

    const match = answer.match(/[A-D]/i);
    const finalAnswer = match ? match[0].toUpperCase() : "No answer";

    res.json({ message: finalAnswer });

  } catch (error) {
    console.error("SERVER ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

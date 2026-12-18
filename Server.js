
const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("NOVA AI is online!");
});

app.post("/chat", async (req, res) => {
  try {
    const response = await ai.responses.create({
      model: "gpt-5.4-mini",
      instructions: "You are NOVA AI, an expert Roblox Lua programmer and game development assistant.",
      input: req.body.message
    });

    res.json({
      reply: response.output_text
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "AI request failed"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("NOVA AI is running!");
});

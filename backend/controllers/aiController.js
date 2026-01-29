const axios = require("axios");

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "google/gemini-2.0-flash-exp:free";

if (!OPENAI_API_KEY) {
  console.warn("⚠️ OPENAI_API_KEY not set. Set it in your .env file.");
}

async function callGemini(prompt) {
  return axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: OPENAI_MODEL,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt }
          ]
        }
      ],
      max_tokens: 600,
      temperature: 0.7
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "HTTP-Referer": "<YOUR_SITE_URL>",
        "X-Title": "<YOUR_SITE_NAME>"
      }
    }
  );
}

exports.recommend = async (req, res) => {
  if (!OPENAI_API_KEY) {
    return res.status(500).json({
      message: "OPENAI_API_KEY not configured. Set it in your .env."
    });
  }

  const { topic = "general", examDate = "soon", preferences = "" } = req.body || {};

  const prompt = `You are a helpful study assistant. The user has an upcoming exam about: ${topic}. The exam is ${examDate}. Preferences: ${preferences}.\nProvide a concise study plan, recommended resources, and tips to prepare effectively. Reply in Indonesian.`;

  try {
    const r = await callGemini(prompt);
    const assistant =
      r.data?.choices?.[0]?.message?.content?.[0]?.text || "";

    return res.json({
      recommendation: assistant,
      raw: r.data,
      provider: "openrouter-gemini"
    });
  } catch (err) {
    const msg = err.response?.data || err.message || err;
    return res.status(500).json({ error: msg, provider: "openrouter-gemini" });
  }
};

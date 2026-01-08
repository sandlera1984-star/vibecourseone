const OPENAI_API_URL = "https://api.openai.com/v1/images/generations";

const buildPlaceholderUrl = (prompt) => {
  const label = encodeURIComponent(prompt.slice(0, 60));
  return `https://placehold.co/512x512/0b1a3a/98d7c2?text=${label}`;
};

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { prompt } = req.body || {};

  if (!prompt) {
    res.status(400).json({ error: "Prompt is required." });
    return;
  }

  if (!process.env.OPENAI_API_KEY) {
    res.status(200).json({ imageUrl: buildPlaceholderUrl(prompt) });
    return;
  }

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt,
        size: "512x512",
      }),
    });

    if (!response.ok) {
      const errorPayload = await response.text();
      res.status(500).json({ error: errorPayload });
      return;
    }

    const data = await response.json();
    const imageUrl = data.data?.[0]?.url;

    if (!imageUrl) {
      res.status(500).json({ error: "No image returned." });
      return;
    }

    res.status(200).json({ imageUrl });
  } catch (error) {
    res.status(500).json({ error: "Failed to reach OpenAI." });
  }
};

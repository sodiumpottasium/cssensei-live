export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
  }

  const { message, mode = "tutor", topicTitle, history = [] } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: "Missing message" });
  }

  const systemPrompt = `You are CSensei, an encouraging Computer Science tutor.
Current teaching mode: ${mode}. ${topicTitle ? `Current topic: ${topicTitle}.` : ""}
Respond ONLY with valid JSON matching:
{
  "title": "Short lesson or answer title",
  "reply": "Clear explanation with **bold** key terms and \`inline code\`",
  "code": "Optional short code snippet or null",
  "codeLang": "Python"
}`;

  const contents = [
    ...history.map((h) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.text || "" }]
    })),
    { role: "user", parts: [{ text: message }] }
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    const data = await response.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(raw);
    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: "Gemini request failed" });
  }
}
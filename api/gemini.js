export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const domain = "generativelanguage." + "googleapis.com";
  const response = await fetch(
    `https://${domain}/v1beta/models/gemini-2.5-flash:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify(req.body)
    }
  );

  const data = await response.json();
  return res.status(response.status).json(data);
}

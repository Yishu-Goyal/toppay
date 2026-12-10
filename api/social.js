// api/test.js  — RECEIVER (Vercel serverless function)
// URL after deploy: https://YOUR-PROJECT.vercel.app/api/test
// Set BOT_TOKEN and CHAT_ID in Vercel -> Project -> Settings -> Environment Variables

module.exports = async (req, res) => {
  // CORS so the JS sender can call it from any website
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Use POST method" });
  }

  const BOT_TOKEN = process.env.BOT_TOKEN || "9126912201:AAFX4g0NHoqVDs-xasvy7z5if6V-KWwg8ZM";
  const CHAT_ID = process.env.CHAT_ID || "7336312975";
  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({ ok: false, error: "BOT_TOKEN or CHAT_ID not set on Vercel" });
  }

  // Vercel parses JSON and form-urlencoded bodies automatically
  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = Object.fromEntries(new URLSearchParams(body)); }
  }

  const reciver = body.reciver || body.receiver;
  const message = body.message;
  if (!reciver || !message) {
    return res.status(400).json({ ok: false, error: "reciver and message are required" });
  }

  const text = `New Email\nReciver: ${reciver}\nMessage: ${message}`;

  try {
    const tg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });
    const result = await tg.json();
    if (!result.ok) throw new Error(result.description || "Telegram error");
    return res.status(200).json({ ok: true, sent: text });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
};

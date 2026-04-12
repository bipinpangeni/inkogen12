// api/send-email.js — Vercel Serverless Function

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { subject, html } = req.body;

  if (!subject || !html) {
    return res.status(400).json({ error: "Missing subject or html" });
  }

  // Hardcoded fallback in case env vars are not set
  const RESEND_API_KEY = process.env.resend_api_key || "re_2Hb1eDs3_PtDwxT2DYUrx9UxsyZoLS2od";
  const TO_EMAIL = process.env.to_email || "inkogent@gmail.com";
  const FROM_EMAIL = process.env.from_email || "onboarding@resend.dev";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        subject,
        html,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend error:", JSON.stringify(data));
      return res.status(response.status).json({ error: data });
    }

    return res.status(200).json({ success: true, id: data.id });
  } catch (err) {
    console.error("Server error:", err.message);
    return res.status(500).json({ error: err.message });
  }
};

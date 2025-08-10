export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });
  const { to, orderId, amount, lang = "en", type = "shipping", ctaUrl = "#" } = req.body || {};
  if (!to || !orderId) return res.status(400).json({ error: "Missing fields" });

  try {
    const sgKey = process.env.SENDGRID_API_KEY;
    if (!sgKey) return res.status(500).json({ error: "SENDGRID_API_KEY not configured" });
    const fs = (await import("fs")).default;
    const path = (await import("path")).default;

    const file = path.join(process.cwd(), "emails", `${type}_${lang}.html`);
    const fallback = path.join(process.cwd(), "emails", `${type}_en.html`);
    let html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : fs.readFileSync(fallback, "utf8");
    html = html.replace("{{ORDER_ID}}", orderId).replace("{{AMOUNT}}", amount || "").replace("{{CTA_URL}}", ctaUrl);

    const body = {
      personalizations: [{ to: [{ email: to }], subject: `Arabian Luxe — ${type}` }],
      from: { email: process.env.SENDGRID_FROM_EMAIL || "no-reply@arabianluxe.example", name: "Arabian Luxe" },
      content: [{ type: "text/html", value: html }]
    };

    const resp = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: { "Authorization": `Bearer ${sgKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      const txt = await resp.text();
      console.error("SendGrid error:", txt);
      return res.status(500).json({ error: "SendGrid send failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Internal error" });
  }
}

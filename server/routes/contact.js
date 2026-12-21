import { Router } from "express";

export const contactRouter = Router();

const OWNER_EMAIL = process.env.OWNER_EMAIL || "mail@sushankckhatri.com.np";
const FROM_EMAIL = process.env.FROM_EMAIL || OWNER_EMAIL;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendEmailViaSendGrid({ to, subject, html, replyTo }) {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) return false;

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: FROM_EMAIL, name: "Sushan KC Khatri" },
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      content: [{ type: "text/html", value: html }],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SendGrid error ${res.status}: ${body}`);
  }
  return true;
}

async function sendEmailViaResend({ to, subject, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `Sushan KC Khatri <${FROM_EMAIL}>`,
      to: [to],
      ...(replyTo ? { reply_to: replyTo.email } : {}),
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend error ${res.status}: ${body}`);
  }
  return true;
}

async function sendEmail({ to, subject, html, replyTo }) {
  if (process.env.SENDGRID_API_KEY) {
    return sendEmailViaSendGrid({ to, subject, html, replyTo });
  }
  if (process.env.RESEND_API_KEY) {
    return sendEmailViaResend({ to, subject, html, replyTo });
  }
  console.warn("SENDGRID_API_KEY / RESEND_API_KEY not set — skipping email");
  return false;
}

async function notifyOwner({ name, email, message }) {
  return sendEmail({
    to: OWNER_EMAIL,
    replyTo: { email, name },
    subject: `New inquiry from ${name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 3px solid #d4a853; padding-left: 12px; color: #333;">${escapeHtml(message)}</blockquote>
    `,
  });
}

async function autoReply({ name, email, message }) {
  return sendEmail({
    to: email,
    replyTo: { email: OWNER_EMAIL, name: "Sushan KC Khatri" },
    subject: "Thanks for reaching out — Sushan KC Khatri",
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #222; line-height: 1.6;">
        <h2 style="color: #d4a853;">Hi ${escapeHtml(name)},</h2>
        <p>Thanks for getting in touch! I've received your message and will personally get back to you within 24 hours.</p>
        <div style="margin: 18px 0; padding: 14px 16px; background: #f8f6f1; border-left: 3px solid #d4a853; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #777;">Your message</p>
          <p style="margin: 0; white-space: pre-line; font-size: 14px; color: #333;">${escapeHtml(message)}</p>
        </div>
        <p>In the meantime, feel free to connect or explore my work:</p>
        <p>
          <a href="https://sushankckhatri.com.np" style="color: #b88c38;">Portfolio</a> &middot;
          <a href="https://github.com/lifewithsushan" style="color: #b88c38;">GitHub</a> &middot;
          <a href="https://www.linkedin.com/in/sushan-kc-khatri-93948a2b8" style="color: #b88c38;">LinkedIn</a> &middot;
          <a href="https://wa.me/9779769364562" style="color: #b88c38;">WhatsApp</a>
        </p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="color: #888; font-size: 13px; margin: 0;">Sushan KC Khatri &middot; Full Stack Developer &amp; AI/ML Engineer &middot; Nepal</p>
      </div>
    `,
  });
}

async function sendWhatsApp({ name, email, message }) {
  if (
    !process.env.TWILIO_ACCOUNT_SID ||
    !process.env.TWILIO_AUTH_TOKEN ||
    !process.env.TWILIO_WHATSAPP_NUMBER ||
    !process.env.OWNER_WHATSAPP
  ) {
    return false;
  }

  const { default: twilio } = await import("twilio");
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

  await client.messages.create({
    from: process.env.TWILIO_WHATSAPP_NUMBER,
    to: process.env.OWNER_WHATSAPP,
    body: `New inquiry from ${name} (${email}):\n\n${message}`,
  });
  return true;
}

contactRouter.post("/", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();
  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }
  if (cleanName.length > 100 || cleanEmail.length > 254 || cleanMessage.length > 5000) {
    return res.status(400).json({ error: "One or more fields are too long" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: "A valid email address is required" });
  }

  const [ownerResult, autoReplyResult, whatsappResult] = await Promise.allSettled([
    notifyOwner({ name: cleanName, email: cleanEmail, message: cleanMessage }),
    autoReply({ name: cleanName, email: cleanEmail, message: cleanMessage }),
    sendWhatsApp({ name: cleanName, email: cleanEmail, message: cleanMessage }),
  ]);

  [ownerResult, autoReplyResult, whatsappResult].forEach((result) => {
    if (result.status === "rejected") console.error("Contact notification failed:", result.reason);
  });

  const ownerNotified = ownerResult.status === "fulfilled" && ownerResult.value === true;
  const autoReplySent = autoReplyResult.status === "fulfilled" && autoReplyResult.value === true;
  const whatsappSent = whatsappResult.status === "fulfilled" && whatsappResult.value === true;

  if (!ownerNotified && !autoReplySent && !whatsappSent) {
    return res.status(503).json({ error: "Message delivery is temporarily unavailable" });
  }

  res.json({ success: true, ownerNotified, autoReplySent, whatsappSent });
});

import { Router } from "express";

export const contactRouter = Router();

const DEFAULT_OWNER_EMAIL = "mail@sushankckhatri.com.np";
const DEFAULT_PUBLIC_EMAIL = "mail@sushankckhatri.com.np";
const EMAIL_TIMEOUT_MS = 15000;

export const OWNER_PROFILE = {
  name: "Sushan KC Khatri",
  title: "Full Stack Developer & AI/ML Engineer",
  phoneDisplay: "+977 9769364562",
  phoneHref: "tel:+9779769364562",
  location: "Satdobato, Lalitpur, Nepal",
  websiteUrl: "https://sushankckhatri.com.np",
  websiteLabel: "sushankckhatri.com.np",
  photoUrl: "https://sushankckhatri.com.np/photo.jpeg",
  githubUrl: "https://github.com/lifewithsushan",
  linkedinUrl: "https://www.linkedin.com/in/sushan-kc-khatri-93948a2b8",
  whatsappUrl: "https://wa.me/9779769364562",
};

function getOwnerEmail() {
  return (process.env.OWNER_EMAIL || DEFAULT_OWNER_EMAIL).trim();
}

function getPublicEmail() {
  return (process.env.PUBLIC_EMAIL || DEFAULT_PUBLIC_EMAIL).trim();
}

function getFromEmail() {
  return (process.env.FROM_EMAIL || getPublicEmail()).trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sanitizeHeader(value) {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

export function buildSignatureHtml(publicEmail = getPublicEmail(), { includeAutoReplyNote = false } = {}) {
  const safeEmail = escapeHtml(publicEmail);
  const safeName = escapeHtml(OWNER_PROFILE.name);
  const safeTitle = escapeHtml(OWNER_PROFILE.title);
  const safeLocation = escapeHtml(OWNER_PROFILE.location);
  const safePhoneDisplay = escapeHtml(OWNER_PROFILE.phoneDisplay);

  const autoReplyNote = includeAutoReplyNote
    ? `<p style="margin: 12px 0 0; font-size: 11px; color: #888888;">This is an automated confirmation reply &mdash; feel free to reply directly to this email.</p>`
    : "";

  return `
<div style="margin-top: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1a1a1a;">
  <p style="margin: 0 0 4px; font-size: 14px; color: #555555;">Warm regards,</p>
  <p style="margin: 0 0 18px; font-family: 'Segoe Script', 'Brush Script MT', 'Apple Chancery', Georgia, serif; font-size: 26px; font-style: italic; font-weight: 400; color: #b88c38; line-height: 1.2;">${safeName}</p>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; max-width: 520px; width: 100%; border-top: 1px solid #ece7dc;">
    <tr>
      <td style="padding: 16px 0 0; vertical-align: top;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse;">
          <tr>
            <td style="vertical-align: top; padding-right: 14px;">
              <a href="${OWNER_PROFILE.websiteUrl}" style="text-decoration: none;">
                <img
                  src="${OWNER_PROFILE.photoUrl}"
                  alt="${safeName}"
                  width="64"
                  height="64"
                  style="display: block; width: 64px; height: 64px; border-radius: 50%; object-fit: cover; object-position: top; border: 2px solid #d4a853;"
                />
              </a>
            </td>
            <td style="width: 2px; background-color: #d4a853; font-size: 0; line-height: 0;">&nbsp;</td>
            <td style="vertical-align: top; padding-left: 14px; font-size: 13px; line-height: 1.5; color: #333333;">
              <p style="margin: 0; font-size: 16px; font-weight: 700; color: #1a1a1a; letter-spacing: 0.01em;">${safeName}</p>
              <p style="margin: 2px 0 8px; font-size: 11px; font-weight: 600; color: #b88c38; text-transform: uppercase; letter-spacing: 0.06em;">${safeTitle}</p>
              <p style="margin: 0; font-size: 12px; color: #444444; line-height: 1.65;">
                <a href="mailto:${safeEmail}" style="color: #444444; text-decoration: none;">${safeEmail}</a><br />
                <a href="${OWNER_PROFILE.phoneHref}" style="color: #444444; text-decoration: none;">${safePhoneDisplay}</a> &nbsp;&middot;&nbsp; ${safeLocation}<br />
                <a href="${OWNER_PROFILE.websiteUrl}" style="color: #b88c38; text-decoration: none; font-weight: 600;">${OWNER_PROFILE.websiteLabel}</a>
              </p>
              <p style="margin: 8px 0 0; font-size: 12px; color: #666666;">
                <a href="${OWNER_PROFILE.websiteUrl}" style="color: #b88c38; text-decoration: none; font-weight: 600;">Portfolio</a>
                &nbsp;&middot;&nbsp;
                <a href="${OWNER_PROFILE.githubUrl}" style="color: #b88c38; text-decoration: none; font-weight: 600;">GitHub</a>
                &nbsp;&middot;&nbsp;
                <a href="${OWNER_PROFILE.linkedinUrl}" style="color: #b88c38; text-decoration: none; font-weight: 600;">LinkedIn</a>
                &nbsp;&middot;&nbsp;
                <a href="${OWNER_PROFILE.whatsappUrl}" style="color: #b88c38; text-decoration: none; font-weight: 600;">WhatsApp</a>
              </p>
            </td>
          </tr>
        </table>
        ${autoReplyNote}
      </td>
    </tr>
  </table>
</div>`.trim();
}

export function buildSignatureText(publicEmail = getPublicEmail(), { includeAutoReplyNote = false } = {}) {
  const lines = [
    "Warm regards,",
    "",
    OWNER_PROFILE.name,
    OWNER_PROFILE.title,
    `Email: ${publicEmail}`,
    `Phone: ${OWNER_PROFILE.phoneDisplay}`,
    `Location: ${OWNER_PROFILE.location}`,
    `Web: ${OWNER_PROFILE.websiteUrl}`,
    `GitHub: ${OWNER_PROFILE.githubUrl}`,
    `LinkedIn: ${OWNER_PROFILE.linkedinUrl}`,
    `WhatsApp: ${OWNER_PROFILE.whatsappUrl}`,
  ];
  if (includeAutoReplyNote) {
    lines.push("", "This is an automated confirmation reply — feel free to reply directly to this email.");
  }
  return lines.join("\n");
}

export function buildOwnerNotificationEmail({ name, email, message }) {
  const ownerEmail = getOwnerEmail();
  const safeName = sanitizeHeader(name);
  const subject = `New inquiry from ${safeName}`;
  const text = [
    "New Contact Form Submission",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
  ].join("\n");
  const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 580px; margin: 0 auto; color: #222222; line-height: 1.6;">
  <h2 style="margin: 0 0 16px; color: #1a1a1a; border-bottom: 2px solid #d4a853; padding-bottom: 8px;">New Contact Form Submission</h2>
  <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
  <p style="margin: 0 0 14px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #b88c38;">${escapeHtml(email)}</a></p>
  <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
  <blockquote style="margin: 0; border-left: 3px solid #d4a853; padding: 10px 14px; background: #f8f6f1; color: #333333; white-space: pre-line; border-radius: 4px;">${escapeHtml(message)}</blockquote>
</div>`.trim();

  return {
    to: ownerEmail,
    replyTo: { email, name: safeName },
    subject,
    text,
    html,
  };
}

export function buildAutoReplyEmail({ name, email, message }) {
  const publicEmail = getPublicEmail();
  const subject = `Thanks for reaching out — ${OWNER_PROFILE.name}`;
  const text = [
    `Hi ${name},`,
    "",
    "Thanks for getting in touch! I've received your message and will personally get back to you within 24 hours.",
    "",
    "Your message:",
    message,
    "",
    buildSignatureText(publicEmail, { includeAutoReplyNote: true }),
  ].join("\n");
  const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #222222; line-height: 1.65; padding: 8px 0;">
  <div style="height: 3px; width: 48px; background-color: #d4a853; margin-bottom: 18px; border-radius: 2px;"></div>
  <h2 style="margin: 0 0 12px; font-size: 22px; color: #1a1a1a;">Hi ${escapeHtml(name)},</h2>
  <p style="margin: 0 0 14px; font-size: 15px; color: #333333;">Thanks for getting in touch! I've received your message and will personally get back to you within 24 hours.</p>
  <div style="margin: 18px 0 8px; padding: 14px 16px; background-color: #f8f6f1; border-left: 3px solid #d4a853; border-radius: 6px;">
    <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #777777;">Your message</p>
    <p style="margin: 0; white-space: pre-line; font-size: 14px; color: #333333;">${escapeHtml(message)}</p>
  </div>
  ${buildSignatureHtml(publicEmail, { includeAutoReplyNote: true })}
</div>`.trim();

  return {
    to: email,
    replyTo: { email: publicEmail, name: OWNER_PROFILE.name },
    subject,
    text,
    html,
  };
}

async function sendEmailViaSendGrid({ to, subject, text, html, replyTo }) {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) return false;

  const content = [
    ...(text ? [{ type: "text/plain", value: text }] : []),
    { type: "text/html", value: html },
  ];

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: getFromEmail(), name: OWNER_PROFILE.name },
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: sanitizeHeader(subject),
      content,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SendGrid error ${res.status}: ${body}`);
  }
  return true;
}

async function sendEmailViaResend({ to, subject, text, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${OWNER_PROFILE.name} <${getFromEmail()}>`,
      to: [to],
      ...(replyTo ? { reply_to: replyTo.email } : {}),
      subject: sanitizeHeader(subject),
      ...(text ? { text } : {}),
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend error ${res.status}: ${body}`);
  }
  return true;
}

async function sendEmail(payload) {
  const hasSendGrid = Boolean(process.env.SENDGRID_API_KEY);
  const hasResend = Boolean(process.env.RESEND_API_KEY);

  if (!hasSendGrid && !hasResend) {
    console.warn("SENDGRID_API_KEY / RESEND_API_KEY not set — skipping email");
    return false;
  }

  let lastError = null;
  if (hasSendGrid) {
    try {
      return await sendEmailViaSendGrid(payload);
    } catch (err) {
      lastError = err;
      console.error("SendGrid send failed:", err);
    }
  }
  if (hasResend) {
    try {
      return await sendEmailViaResend(payload);
    } catch (err) {
      lastError = err;
      console.error("Resend send failed:", err);
    }
  }

  throw lastError;
}

async function notifyOwner(inquiry) {
  return sendEmail(buildOwnerNotificationEmail(inquiry));
}

async function autoReply(inquiry) {
  return sendEmail(buildAutoReplyEmail(inquiry));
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
  const { name, email, message } = req.body ?? {};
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

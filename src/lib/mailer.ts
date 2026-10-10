import nodemailer from "nodemailer";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export class MailerNotConfiguredError extends Error {}

// Sends a site notification to CONTACT_TO (info@techvantalabs.com) via the SMTP account in .env.local.
export async function sendSiteMail({
  subject,
  text,
  html,
  replyTo,
}: {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO ?? user;

  if (!host || !user || !pass) {
    throw new MailerNotConfiguredError("SMTP configuration missing (SMTP_HOST / SMTP_USER / SMTP_PASS).");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 = implicit TLS, 587 = STARTTLS
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"TechVanta Labs" <${user}>`,
    to,
    replyTo,
    subject,
    text,
    html,
  });
}

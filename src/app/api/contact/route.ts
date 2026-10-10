import { NextResponse } from "next/server";
import { EMAIL_PATTERN, escapeHtml, MailerNotConfiguredError, sendSiteMail } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  message?: string;
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const address = payload.address?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  // Server-side validation mirrors the client form.
  if (!name || !email || !phone || !address || !message) {
    return NextResponse.json(
      { success: false, message: "Please fill in all the required fields." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (phone.replace(/\D/g, "").length !== 10) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid 10-digit mobile number." },
      { status: 400 },
    );
  }

  const subject = `New enquiry from ${name} — TechVanta Labs`;

  const text = [
    "New contact enquiry from techvantalabs.com",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phone}`,
    `Address: ${address}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;line-height:1.6">
      <h2 style="margin:0 0 16px;color:#2563eb">New enquiry</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px">
        <tbody>
          <tr><td style="padding:6px 12px;font-weight:bold;width:120px">Name</td><td style="padding:6px 12px">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold">Email</td><td style="padding:6px 12px"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold">Phone</td><td style="padding:6px 12px">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold">Address</td><td style="padding:6px 12px">${escapeHtml(address)}</td></tr>
        </tbody>
      </table>
      <h3 style="margin:20px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;margin:0;padding:12px;background:#f1f5f9;border-radius:8px">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    await sendSiteMail({ subject, text, html, replyTo: `"${name}" <${email}>` });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error(error.message);
      return NextResponse.json(
        { success: false, message: "Email service is not configured. Please try again later." },
        { status: 500 },
      );
    }
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { success: false, message: "We couldn't send your message right now. Please try again in a moment." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Thanks — we received your message and will get back to you soon.",
  });
}

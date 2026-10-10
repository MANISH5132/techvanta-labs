import { NextResponse } from "next/server";

import { productPages } from "@/data/product-pages";
import { EMAIL_PATTERN, escapeHtml, MailerNotConfiguredError, sendSiteMail } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LicensePayload = {
  product?: string;
  name?: string;
  business?: string;
  email?: string;
  phone?: string;
  city?: string;
  licenses?: string | number;
  machineCode?: string;
  message?: string;
};

const MAX_FIELD_LENGTH = 2000;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : "";
}

export async function POST(request: Request) {
  let payload: LicensePayload;

  try {
    payload = (await request.json()) as LicensePayload;
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const product = clean(payload.product);
  const name = clean(payload.name);
  const business = clean(payload.business);
  const email = clean(payload.email);
  const phone = clean(payload.phone);
  const city = clean(payload.city);
  const licenses = Number(payload.licenses);
  const machineCode = clean(payload.machineCode);
  const message = clean(payload.message);

  // Server-side validation mirrors the client form.
  if (!productPages.some((item) => item.title === product)) {
    return NextResponse.json({ success: false, message: "Please choose a product." }, { status: 400 });
  }

  if (!name || !business || !email || !phone || !city) {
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

  if (!Number.isInteger(licenses) || licenses < 1 || licenses > 1000) {
    return NextResponse.json(
      { success: false, message: "Please enter how many PCs need a licence (1 or more)." },
      { status: 400 },
    );
  }

  const rows: [string, string][] = [
    ["Product", product],
    ["Name", name],
    ["Business", business],
    ["Email", email],
    ["Phone", phone],
    ["City / State", city],
    ["No. of PCs", String(licenses)],
    ["Machine code", machineCode || "Not provided"],
  ];

  const subject = `Licence request: ${product} — ${business}`;

  const text = [
    `New licence request from techvantalabs.com`,
    "",
    ...rows.map(([label, value]) => `${`${label}:`.padEnd(14)}${value}`),
    "",
    "Message:",
    message || "—",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0f172a;line-height:1.6">
      <h2 style="margin:0 0 16px;color:#2563eb">Licence request — ${escapeHtml(product)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px">
        <tbody>
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding:6px 12px;font-weight:bold;width:140px">${label}</td><td style="padding:6px 12px">${
                  label === "Email"
                    ? `<a href="mailto:${escapeHtml(value)}">${escapeHtml(value)}</a>`
                    : label === "Machine code"
                      ? `<code>${escapeHtml(value)}</code>`
                      : escapeHtml(value)
                }</td></tr>`,
            )
            .join("")}
        </tbody>
      </table>
      <h3 style="margin:20px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;margin:0;padding:12px;background:#f1f5f9;border-radius:8px">${escapeHtml(message || "—")}</p>
    </div>
  `;

  try {
    await sendSiteMail({ subject, text, html, replyTo: `"${name}" <${email}>` });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error(error.message);
      return NextResponse.json(
        { success: false, message: "Email service is not configured. Please email us directly." },
        { status: 500 },
      );
    }
    console.error("Failed to send licence request email:", error);
    return NextResponse.json(
      { success: false, message: "We couldn't send your request right now. Please try again or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Thanks — we received your licence request. Our team will email you the price and licence details soon.",
  });
}

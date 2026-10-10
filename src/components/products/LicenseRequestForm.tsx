"use client";

import { useState } from "react";

import { site } from "@/data/site";
import { licenseMailtoHref } from "@/lib/license-mailto";

type FormState = {
  product: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  city: string;
  licenses: string;
  machineCode: string;
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-slate-950 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100 sm:text-sm";

function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-slate-950">{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-xs leading-5 text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function LicenseRequestForm({ products, defaultProduct }: { products: string[]; defaultProduct: string }) {
  const initialState: FormState = {
    product: defaultProduct,
    name: "",
    business: "",
    email: "",
    phone: "",
    city: "",
    licenses: "1",
    machineCode: "",
    message: "",
  };

  const [form, setForm] = useState<FormState>(initialState);
  const [popup, setPopup] = useState<{ title: string; message: string; tone: "error" | "success" } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function validate() {
    const missing: string[] = [];
    if (!form.name.trim()) missing.push("Name");
    if (!form.business.trim()) missing.push("Business / Store Name");
    if (!form.email.trim()) missing.push("Email");
    if (!form.phone.trim()) missing.push("Mobile Number");
    if (!form.city.trim()) missing.push("City / State");

    if (missing.length > 0) {
      setPopup({ tone: "error", title: "Please fill in the missing details", message: `We still need: ${missing.join(", ")}.` });
      return false;
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setPopup({ tone: "error", title: "Please enter a valid email", message: "The email address does not look right." });
      return false;
    }
    if (form.phone.replace(/\D/g, "").length !== 10) {
      setPopup({ tone: "error", title: "Please enter a valid mobile number", message: "The mobile number should contain exactly 10 digits." });
      return false;
    }
    const licenses = Number(form.licenses);
    if (!Number.isInteger(licenses) || licenses < 1) {
      setPopup({ tone: "error", title: "Please check the number of PCs", message: "Enter how many PCs need a licence (1 or more)." });
      return false;
    }
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setPopup(null);

    try {
      const response = await fetch("/api/license-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, licenses: Number(form.licenses) }),
      });
      const data = (await response.json().catch(() => null)) as null | { success?: boolean; message?: string };

      if (!response.ok || !data?.success) {
        setPopup({
          tone: "error",
          title: "Submission failed",
          message: data?.message?.trim() || "We couldn't send your request right now. Please try again or email us directly.",
        });
        return;
      }

      setPopup({
        tone: "success",
        title: "Request sent",
        message: data.message?.trim() || "Thanks — we received your licence request and will get back to you soon.",
      });
      setForm(initialState);
    } catch {
      setPopup({ tone: "error", title: "Network error", message: "Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {popup ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 px-4" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="license-popup-title"
            className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.28)]"
          >
            <p
              className={`text-xs font-semibold uppercase tracking-[0.3em] ${
                popup.tone === "error" ? "text-rose-600" : "text-blue-600"
              }`}
            >
              {popup.tone === "error" ? "Please check" : "Success"}
            </p>
            <h4 id="license-popup-title" className="card-title mt-3 text-slate-950">
              {popup.title}
            </h4>
            <p className="mt-3 text-sm leading-6 text-slate-600">{popup.message}</p>
            <button
              type="button"
              onClick={() => setPopup(null)}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}

      <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <Field label="Product" className="sm:col-span-2">
          <select
            name="product"
            value={form.product}
            onChange={(event) => updateField("product", event.target.value)}
            className={inputClass}
          >
            {products.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Name">
          <input className={inputClass} value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Your name" autoComplete="name" />
        </Field>
        <Field label="Business / Store Name">
          <input className={inputClass} value={form.business} onChange={(e) => updateField("business", e.target.value)} placeholder="Business or store name" autoComplete="organization" />
        </Field>
        <Field label="Email">
          <input type="email" className={inputClass} value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Mobile Number">
          <input type="tel" className={inputClass} value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="10-digit mobile number" autoComplete="tel" />
        </Field>
        <Field label="City / State">
          <input className={inputClass} value={form.city} onChange={(e) => updateField("city", e.target.value)} placeholder="e.g. Bhopal, Madhya Pradesh" autoComplete="address-level2" />
        </Field>
        <Field label="Number of PCs">
          <input type="number" min={1} inputMode="numeric" className={inputClass} value={form.licenses} onChange={(e) => updateField("licenses", e.target.value)} />
        </Field>
        <Field
          label="Machine Code (optional)"
          hint="Shown in the app's licence / activation window. Each licence key is made for one PC."
          className="sm:col-span-2"
        >
          <input className={`${inputClass} font-mono`} value={form.machineCode} onChange={(e) => updateField("machineCode", e.target.value)} placeholder="e.g. EAZNW-VWHS8-K064B-9MSHB" spellCheck={false} />
        </Field>
        <Field label="Message (optional)" className="sm:col-span-2">
          <textarea
            rows={3}
            className={`${inputClass} min-h-[6.5rem] resize-y`}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Anything else we should know"
          />
        </Field>

        <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting ? "true" : "false"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-wait disabled:opacity-80"
          >
            {isSubmitting ? "Sending…" : "Request Licence"}
          </button>
          <a
            href={licenseMailtoHref(form.product)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
          >
            Or email us directly
          </a>
        </div>
        <p className="text-sm leading-6 text-slate-500 sm:col-span-2">
          Your request goes to{" "}
          <a href={`mailto:${site.contactInfo.email}`} className="font-medium text-blue-600 no-underline hover:text-blue-700">
            {site.contactInfo.email}
          </a>
          . We reply with the price and your licence key.
        </p>
      </form>
    </>
  );
}

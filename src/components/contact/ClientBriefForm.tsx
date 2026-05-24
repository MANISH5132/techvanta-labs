"use client";

import { useMemo, useState } from "react";

import { site } from "@/data/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
};

type FieldStatus = "neutral" | "valid" | "invalid";

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

function ProjectFormField({
  label,
  name,
  type = "text",
  placeholder,
  rows,
  value,
  status = "neutral",
  onChange,
}: {
  label: string;
  name: keyof FormState;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  rows?: number;
  value: string;
  status?: FieldStatus;
  onChange: (name: keyof FormState, value: string) => void;
}) {
  const baseClass =
    "mt-2 w-full rounded-xl border bg-white px-4 py-2.5 text-base text-slate-950 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:ring-4 sm:text-sm";

  const stateClasses =
    status === "valid"
      ? "border-emerald-300 focus:border-emerald-400 focus:ring-emerald-100"
      : status === "invalid"
        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
        : "border-slate-200 focus:border-blue-300 focus:ring-blue-100";

  return (
    <label className="block">
      <span
        className={`text-sm font-semibold ${
          status === "valid"
            ? "text-emerald-700"
            : status === "invalid"
              ? "text-rose-700"
              : "text-slate-950"
        }`}
      >
        {label}
      </span>
      {rows ? (
        <textarea
          name={name}
          rows={rows}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          placeholder={placeholder}
          aria-invalid={status === "invalid" ? "true" : "false"}
          className={`${baseClass} ${stateClasses} min-h-[7.25rem] resize-y`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          placeholder={placeholder}
          aria-invalid={status === "invalid" ? "true" : "false"}
          className={`${baseClass} ${stateClasses}`}
        />
      )}
    </label>
  );
}

function ButtonIcon({ kind }: { kind: "submit" | "reset" }) {
  const common = "h-4 w-4 transition-transform duration-200";

  switch (kind) {
    case "submit":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={common}>
          <path d="M5 12h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m11 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "reset":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={common}>
          <path d="M7 7v4h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 11A6.5 6.5 0 1 1 12 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ClientBriefForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [popup, setPopup] = useState<{ title: string; message: string; tone: "error" | "success" } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fieldStatus = useMemo<Record<keyof FormState, FieldStatus>>(() => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digits = form.phone.replace(/\D/g, "");

    return {
      name: !form.name.trim() ? "neutral" : form.name.trim().length >= 2 ? "valid" : "invalid",
      email: !form.email.trim() ? "neutral" : emailPattern.test(form.email.trim()) ? "valid" : "invalid",
      phone: !form.phone.trim() ? "neutral" : digits.length === 10 ? "valid" : "invalid",
      address: !form.address.trim() ? "neutral" : form.address.trim().length >= 5 ? "valid" : "invalid",
      message: !form.message.trim() ? "neutral" : form.message.trim().length >= 10 ? "valid" : "invalid",
    };
  }, [form]);

  const missingFields = useMemo(() => {
    const missing: string[] = [];

    if (!form.name.trim()) missing.push("Name");
    if (!form.email.trim()) missing.push("Email");
    if (!form.phone.trim()) missing.push("Mobile Number");
    if (!form.address.trim()) missing.push("Address");
    if (!form.message.trim()) missing.push("Your Message");

    return missing;
  }, [form]);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function validate() {
    if (missingFields.length > 0) {
      const list = missingFields.join(", ");
      setPopup({
        tone: "error",
        title: "Please fill in the missing details",
        message: `We still need: ${list}.`,
      });
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setPopup({
        tone: "error",
        title: "Please enter a valid email",
        message: "The email address does not look right.",
      });
      return false;
    }

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setPopup({
        tone: "error",
        title: "Please enter a valid mobile number",
        message: "The mobile number should contain exactly 10 digits.",
      });
      return false;
    }

    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setPopup(null);

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "21e8f04c-a0c3-4538-a1c3-e75413d91ce4";

      const payload = {
        access_key: accessKey,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        message: form.message.trim(),
        Name: form.name.trim(),
        Email: form.email.trim(),
        "Mobile Number": form.phone.trim(),
        Address: form.address.trim(),
        Message: form.message.trim(),
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as null | { success?: boolean; message?: string };

      if (!response.ok || !data?.success) {
        const message =
          data?.message?.trim() ||
          "We couldn't submit your message right now. Please try again in a moment.";
        setPopup({
          tone: "error",
          title: "Submission failed",
          message,
        });
        return;
      }

      setPopup({
        tone: "success",
        title: "Message sent",
        message: data.message?.trim() || "Thanks — we received your message and will get back to you soon.",
      });
      setForm(initialState);
    } catch {
      setPopup({
        tone: "error",
        title: "Network error",
        message: "Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    if (isSubmitting) return;
    setForm(initialState);
    setPopup(null);
  }

  return (
    <>
      {popup ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 px-4" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="w-full max-w-md rounded-[1.75rem] bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.28)]"
          >
            <p
              className={`text-xs font-semibold uppercase tracking-[0.3em] ${
                popup.tone === "error" ? "text-rose-600" : "text-blue-600"
              }`}
            >
              {popup.tone === "error" ? "Missing Details" : "Success"}
            </p>
            <h4 id="contact-popup-title" className="card-title mt-3 text-slate-950">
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

      <div className="mx-auto mt-8 max-w-4xl rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_14px_30px_rgba(15,23,42,0.06)] sm:p-5 lg:p-6">
        <div>
          <h3 className="card-title text-blue-600">
            Contact Us
          </h3>

          <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
            <ProjectFormField
              label="Name"
              name="name"
              placeholder="Name"
              value={form.name}
              status={fieldStatus.name}
              onChange={updateField}
            />
            <ProjectFormField
              label="Email"
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              status={fieldStatus.email}
              onChange={updateField}
            />
            <ProjectFormField
              label="Mobile Number"
              name="phone"
              type="tel"
              placeholder="Mobile Number"
              value={form.phone}
              status={fieldStatus.phone}
              onChange={updateField}
            />
            <ProjectFormField
              label="Address"
              name="address"
              placeholder="Address"
              value={form.address}
              status={fieldStatus.address}
              onChange={updateField}
            />
            <div className="sm:col-span-2">
              <ProjectFormField
                label="Your Message..."
                name="message"
                placeholder="Your Message..."
                rows={3}
                value={form.message}
                status={fieldStatus.message}
                onChange={updateField}
              />
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting ? "true" : "false"}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_24px_rgba(15,23,42,0.12)] disabled:cursor-wait disabled:opacity-100"
              >
                <span
                  className={
                    isSubmitting
                      ? "animate-spin"
                      : "transition-transform duration-300 group-hover:rotate-[360deg] motion-reduce:transform-none"
                  }
                >
                  <ButtonIcon kind="submit" />
                </span>
                <span className="transition-colors duration-200 group-hover:text-blue-600">Submit</span>
              </button>
	              <button
	                type="button"
	                onClick={handleReset}
	                disabled={isSubmitting}
	                className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
	              >
	                <span className="transition-transform duration-300 group-hover:rotate-[360deg] motion-reduce:transform-none">
	                  <ButtonIcon kind="reset" />
	                </span>
	                Reset
	              </button>
	              <p className="text-sm leading-6 text-slate-500">
	                Our team will review your inquiry and respond via{" "}
	                <a
	                  href={`mailto:${site.contactInfo.email}`}
	                  className="font-medium text-blue-600 underline underline-offset-2 transition-colors hover:text-blue-700"
	                >
	                  {site.contactInfo.email}
	                </a>
	              </p>
	            </div>
	          </form>
	        </div>
	      </div>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | TechVanta Labs",
  description: "Contact TechVanta Labs for software, website, app, and digital solutions.",
};

function ContactIcon({ kind }: { kind: "email" | "phone" | "address" }) {
  switch (kind) {
    case "email":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
          <path
            d="M4 5.5h12v9H4v-9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m4.5 6 5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
          <path
            d="M6 3.8h1.4c.4 0 .8.2 1 .6l1.2 2.7c.2.5.1 1-.2 1.4l-1 1.1c.9 1.8 2.4 3.3 4.2 4.2l1.1-1c.4-.4.9-.4 1.4-.2l2.7 1.2c.4.2.6.5.6 1V14c0 1-1 1.8-2 1.8C8.8 15.8 4.2 11.2 4.2 5.8c0-1 .8-2 1.8-2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "address":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
          <path
            d="M10 17s4.5-4.1 4.5-8.2A4.5 4.5 0 1 0 5.5 8.8C5.5 12.9 10 17 10 17Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="8.8" r="1.4" fill="currentColor" />
        </svg>
      );
  }
}

function ContactDetailCard({
  kind,
  label,
  value,
  href,
}: {
  kind: "email" | "phone" | "address";
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
        <ContactIcon kind={kind} />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950">{label}</p>
        <p className="mt-1 text-sm leading-7 text-slate-600">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="block rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(37,99,235,0.10)]"
    >
      {content}
    </Link>
  );
}

export default function ContactPage() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionHeading
            eyebrow="Contact"
            title="Contact TechVanta Labs"
            description="We’re ready to help you with intelligent, scalable, and user-focused digital solutions."
          />

          <div className="rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600">
              What You Can Expect
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              We deliver custom software, modern websites, mobile apps, and enterprise platforms
              with transparent communication, dedicated support, and a client-first approach.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Based in {site.companyInfo.location}, we serve clients across India and help teams
              streamline operations, strengthen their brand, and accelerate growth.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ContactDetailCard
            kind="email"
            label="Email"
            value={site.contactInfo.email}
            href={`mailto:${site.contactInfo.email}`}
          />
          <ContactDetailCard
            kind="phone"
            label="Phone"
            value={site.contactInfo.phones.join(" • ")}
            href={`tel:${site.contactInfo.phones[0].replace(/[^+\d]/g, "")}`}
          />
          <ContactDetailCard
            kind="address"
            label="Office"
            value={site.contactInfo.address}
          />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-600">
              Company Details
            </p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <p className="font-semibold text-slate-950">{site.contactInfo.company}</p>
              <p>{site.contactInfo.website}</p>
              <p>{site.contactInfo.address}</p>
              <p>{site.contactInfo.email}</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-blue-600 p-6 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-100">
              Support Promise
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Backed by transparent communication and dedicated support.
            </h2>
            <p className="mt-4 text-sm leading-7 text-blue-50">
              From software and apps to websites and digital marketing, every solution we create
              is driven by a deep understanding of your business goals.
            </p>
            <p className="mt-4 text-sm leading-7 text-blue-50">
              Our team blends technical expertise with innovative thinking to deliver reliable,
              future-ready systems that help you streamline operations and accelerate growth.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`mailto:${site.contactInfo.email}`}
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-lg"
              >
                Email Us
              </Link>
              <Link
                href={`tel:${site.contactInfo.phones[0].replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Call Now
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import type { Metadata } from "next";

import { ClientBriefForm } from "@/components/contact/ClientBriefForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact | TechVanta Labs",
  description: "Contact TechVanta Labs for software, website, app, and digital solutions.",
  pathname: "/contact",
  keywords: ["contact TechVanta Labs", "request a quote", "project inquiry", "software agency contact"],
});

function ContactIcon({ kind }: { kind: "email" | "phone" | "address" }) {
  switch (kind) {
    case "email":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 transition-colors duration-300">
          <path d="M5 7h14v10H5V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m6 8 6 4.5L18 8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 transition-colors duration-300">
          <path d="M8 5.5h1.4l1.1 3-1.2 1.1c1 2 2.7 3.7 4.7 4.7l1.1-1.2 3 1.1V16a2 2 0 0 1-2 2C10.4 18 6 13.6 6 8a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    case "address":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 transition-colors duration-300">
          <path
            d="M12 20s5-4.6 5-9.1a5 5 0 1 0-10 0C7 15.4 12 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.9" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

function ExpectationIcon({ kind }: { kind: "Fast" | "Practical" | "Supportive" }) {
  const common = "h-5 w-5 transition-colors duration-300";

  switch (kind) {
    case "Fast":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={common}>
          <path d="M12 4v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m15.8 8.2 3.5-1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m16 12.5 4.4.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m11 12 2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 20a8 8 0 1 0-8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Practical":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={common}>
          <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 9v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Supportive":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={common}>
          <path d="M4.8 14a7.2 7.2 0 0 1 14.4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.8 14v1.8A2.2 2.2 0 0 0 7 18h1.2v-4H7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.2 14v1.8A2.2 2.2 0 0 1 17 18h-1.2v-4H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.8 18.1h2.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.4 15.2h1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

function ExpectationCard({
  kind,
  title,
  description,
}: {
  kind: "Fast" | "Practical" | "Supportive";
  title: string;
  description: string;
}) {
  return (
    <article className="group rounded-[1.5rem] border border-blue-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
      <div className="mobile-card-icon inline-flex rounded-xl bg-blue-50 p-2 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
        <ExpectationIcon kind={kind} />
      </div>
      <p className="card-title mt-4 text-blue-600 transition-colors duration-300 group-hover:text-blue-700">
        {title}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

function ContactMethodCard({
  kind,
  label,
  value,
  lines,
  valueClassName,
  href,
}: {
  kind: "email" | "phone" | "address";
  label: string;
  value: string;
  lines?: readonly string[];
  valueClassName?: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="mobile-card-icon flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600">
        <ContactIcon kind={kind} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="card-title text-slate-950">{label}</p>
        {lines?.length ? (
          <div className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
            {lines.map((line) => (
              <p key={line} className="break-words">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <p className={`mt-2 text-sm leading-6 text-slate-600 ${valueClassName ?? ""}`.trim()}>
            {value}
          </p>
        )}
      </div>
    </>
  );

  const className =
    "group flex h-full items-center gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]";

  if (!href) {
    return <div className={className}>{inner}</div>;
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

function InfoPanel({
  title,
  description,
  eyebrow,
  inverse = false,
}: {
  title: string;
  description: string;
  eyebrow: string;
  inverse?: boolean;
}) {
  return (
    <article
      className={`rounded-[2rem] border p-6 shadow-sm transition-all duration-300 ${
        inverse
          ? "border-slate-200 bg-slate-950 text-white shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
          : "border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_100%)] shadow-[0_18px_50px_rgba(37,99,235,0.08)]"
      }`}
    >
      <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${inverse ? "text-blue-200" : "text-blue-600"}`}>
        {eyebrow}
      </p>
      <h3 className={`mt-3 text-2xl font-semibold tracking-tight ${inverse ? "text-white" : "text-slate-950"}`}>
        {title}
      </h3>
      <p className={`mt-4 text-sm leading-7 sm:text-base ${inverse ? "text-slate-300" : "text-slate-600"}`}>
        {description}
      </p>
    </article>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-white text-slate-950">
      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
	          <SectionHeading
	            eyebrow="Contact"
	            title="Contact TechVanta Labs"
	            description="We’re ready to help you with intelligent, scalable, and user-focused digital solutions."
	            descriptionClassName="text-[16px] leading-7 sm:text-[16px] sm:leading-7"
	          />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch">
            <div className="flex h-full flex-col rounded-[2.25rem] border border-blue-100 bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_58%,#ffffff_100%)] p-6 shadow-[0_18px_50px_rgba(37,99,235,0.08)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                What You Can Expect
              </p>
              <p className="mt-4 max-w-2xl text-[16px] leading-8 text-slate-600 sm:text-[16px]">
                We deliver custom software, modern websites, mobile apps, and enterprise platforms
                with transparent communication, dedicated support, and a client-first approach.
              </p>
              <p className="mt-4 max-w-2xl text-[16px] leading-8 text-slate-600 sm:text-[16px]">
                Based in {site.companyInfo.location}, we serve clients across India and help teams
                streamline operations, strengthen their brand, and accelerate growth.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <ExpectationCard
                  kind="Fast"
                  title="Fast"
                  description="Clear next steps and quick replies."
                />
                <ExpectationCard
                  kind="Practical"
                  title="Practical"
                  description="Advice grounded in your goals."
                />
                <ExpectationCard
                  kind="Supportive"
                  title="Supportive"
                  description="Communication that stays with the project."
                />
              </div>
            </div>

            <div className="grid gap-4">
	              <InfoPanel
	                eyebrow="Contact Snapshot"
	                title="Clear channels. Fast response. Human support."
	                description="Use the details below to reach the right person quickly. We keep the process simple so it is easy to start a conversation."
	              />
	
	              <div className="grid gap-4 sm:grid-cols-2">
	                <ContactMethodCard
	                  kind="email"
	                  label="Email"
	                  value={site.contactInfo.email}
	                  valueClassName="font-medium text-blue-600 underline underline-offset-2 transition-colors group-hover:text-blue-700"
	                  href={`mailto:${site.contactInfo.email}`}
	                />
	                <ContactMethodCard
	                  kind="phone"
	                  label="Phone"
	                  value={site.contactInfo.phones.join(" • ")}
	                  lines={site.contactInfo.phones}
	                  href={`tel:${site.contactInfo.phones[0].replace(/[^+\d]/g, "")}`}
	                />
	              </div>
	
	              <ContactMethodCard kind="address" label="Office" value={site.contactInfo.address} />
	            </div>
	          </div>

          <ClientBriefForm />

        </Container>
      </section>
    </div>
  );
}

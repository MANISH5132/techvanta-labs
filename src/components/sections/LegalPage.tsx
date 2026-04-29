import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type LegalSection = {
  title: string;
  text?: readonly string[];
  bullets?: readonly string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  sections: readonly LegalSection[];
  contactTitle: string;
  contact: {
    company: string;
    email: string;
    address: string;
  };
};

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
  contactTitle,
  contact,
}: LegalPageProps) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:34px_34px] opacity-40" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionHeading eyebrow={eyebrow} title={title} description={updated} />
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white/95 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Policy Summary
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Clear terms, privacy practices, and service policies designed to keep expectations aligned.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                {section.title}
              </h2>
              {section.text ? (
                <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                  {section.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
              {section.bullets ? (
                <ul className="mt-4 grid gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-7 text-slate-600">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-blue-100 bg-blue-50/60 p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            {contactTitle}
          </p>
          <div className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
            <p>{contact.company}</p>
            <p>{contact.email}</p>
            <p>{contact.address}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

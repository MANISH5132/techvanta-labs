import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

function ExpertiseIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 text-blue-600";

  switch (kind) {
    case "Cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M7.5 18.5h9.2a3.3 3.3 0 0 0 .5-6.56 5.5 5.5 0 0 0-10.7 1.2A2.9 2.9 0 0 0 7.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 3l6 2.2v5.5c0 4.2-2.7 7.9-6 9.3-3.3-1.4-6-5.1-6-9.3V5.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="m9.5 12 1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Analytics":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-3 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "App":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="6.5" y="3.5" width="11" height="17" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 16h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Chart":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15h2V9H8v6Zm4 0h2V6h-2v9Zm4 0h2v-4h-2v4Z" fill="currentColor" />
        </svg>
      );
  }
}

export function ExpertisePreview() {
  return (
    <section id="expertise" className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
      <Container>
        <SectionHeading
          eyebrow={site.expertisePage.eyebrow}
          title={site.expertisePage.title}
          description={site.expertisePage.description}
        />

        <div className="mt-8 flex flex-wrap justify-center gap-5">
          {site.expertisePage.items.map((item) => (
            <article
              key={item.title}
              className="group relative w-full max-w-[24rem] overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(37,99,235,0.10)] md:w-[calc(50%-0.625rem)] xl:w-[calc(33.333%-0.9rem)]"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.24),transparent_60%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.96))]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.08),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.18),transparent_50%)] mix-blend-screen" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <div className="mobile-card-icon inline-flex shrink-0 rounded-2xl bg-blue-50 p-3 ring-1 ring-inset ring-blue-100 transition-colors group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15">
                    <ExpertiseIcon kind={item.icon} />
                  </div>
                  <h3 className="card-title min-w-0 flex-1 text-slate-950 transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-200">
                  {item.description}
                </p>

                <div className="mt-6 h-px w-16 bg-gradient-to-r from-blue-600 to-transparent opacity-100 transition-opacity duration-300 group-hover:opacity-70" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

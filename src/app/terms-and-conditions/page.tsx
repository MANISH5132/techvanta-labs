import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions | TechVanta Labs",
  description: "Terms and conditions page coming soon.",
};

export default function TermsPage() {
  return (
    <section className="flex min-h-[60vh] items-center bg-white py-12 sm:py-16 landscape:py-8">
      <Container>
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-blue-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] px-4 py-12 text-center shadow-sm sm:px-8 sm:py-16 landscape:px-6 landscape:py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-blue-600">
            Terms & Conditions
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 text-balance sm:text-5xl landscape:text-4xl">
            Content Coming Soon
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-600">
            We are preparing this page and will share the terms and conditions here soon.
          </p>
        </div>
      </Container>
    </section>
  );
}

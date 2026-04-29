import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | TechVanta Labs",
  description: "Terms and conditions for TechVanta Labs.",
};

export default function TermsPage() {
  return <LegalPage {...site.legal.terms} />;
}

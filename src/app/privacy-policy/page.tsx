import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | TechVanta Labs",
  description: "Privacy policy for TechVanta Labs.",
};

export default function PrivacyPage() {
  return <LegalPage {...site.legal.privacy} />;
}

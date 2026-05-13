import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cancellation & Refund Policy | TechVanta Labs",
  description: "Cancellation and refund policy for TechVanta Labs.",
  pathname: "/cancellation-refund-policy",
  keywords: ["cancellation policy", "refund policy", "terms", "billing"],
});

export default function CancellationRefundPage() {
  return <LegalPage {...site.legal.cancellation} />;
}

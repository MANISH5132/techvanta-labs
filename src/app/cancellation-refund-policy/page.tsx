import type { Metadata } from "next";

import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | TechVanta Labs",
  description: "Cancellation and refund policy for TechVanta Labs.",
};

export default function CancellationRefundPage() {
  return <LegalPage {...site.legal.cancellation} />;
}

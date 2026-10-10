import type { Metadata } from "next";

import { Homepage } from "@/components/home/Homepage";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TechVanta Labs | Premium Digital Solutions",
  description: site.companyInfo.description,
  pathname: "/",
  keywords: [
    "TechVanta Labs",
    "premium digital solutions",
    "custom software development",
    "web development",
    "mobile app development",
    "ERP development",
    "CRM development",
    "LMS development",
    "business intelligence",
    "cloud computing",
    "cyber security",
  ],
});

export default function Home() {
  return <Homepage />;
}

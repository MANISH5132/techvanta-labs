import type { Metadata } from "next";

import { Homepage } from "@/components/home/Homepage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "TechVanta Labs | Premium Digital Solutions",
  description: site.companyInfo.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <Homepage />;
}

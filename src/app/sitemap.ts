import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

const routes = [
  "/",
  "/about",
  "/services",
  "/products",
  "/products/lekha-erp",
  "/products/personal-desktop-screen",
  "/products/personal-desktop-screen/user-guide",
  "/expertise",
  "/why-choose-us",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cancellation-refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}

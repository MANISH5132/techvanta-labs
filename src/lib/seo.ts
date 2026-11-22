import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://techvantalabs.com";

export function getSiteUrl(): URL {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  try {
    return new URL(envUrl || DEFAULT_SITE_URL);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
}

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, getSiteUrl()).toString();
}

type BuildMetadataInput = {
  title: string;
  description: string;
  pathname: string;
  keywords?: string[];
  ogImagePath?: string;
};

export function buildPageMetadata({
  title,
  description,
  pathname,
  keywords,
  ogImagePath = "/opengraph-image",
}: BuildMetadataInput): Metadata {
  // The root layout title template adds " | TechVanta Labs" to the page title, so strip it here to avoid a doubled suffix.
  // Social cards have no template, so they get the full title.
  const pageTitle = title.replace(/\s*\|\s*TechVanta Labs$/, "");
  const socialTitle = `${pageTitle} | TechVanta Labs`;
  return {
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: pathname,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImagePath],
    },
  };
}


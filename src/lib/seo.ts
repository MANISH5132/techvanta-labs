import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://techvanta-labs.vercel.app";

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
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title,
      description,
      url: pathname,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImagePath],
    },
  };
}


import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getSiteUrl } from "@/lib/seo";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    default: "TechVanta Labs",
    template: "%s | TechVanta Labs",
  },
  description:
    "TechVanta Labs builds custom software, websites, mobile apps, ERP, CRM, LMS, and digital solutions for growing businesses.",
  applicationName: "TechVanta Labs",
  metadataBase: siteUrl,
  keywords: [
    "TechVanta Labs",
    "custom software",
    "web development",
    "mobile apps",
    "ERP development",
    "CRM development",
    "LMS development",
    "digital solutions",
  ],
  creator: "TechVanta Labs",
  publisher: "TechVanta Labs",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "TechVanta Labs",
    title: "TechVanta Labs",
    description:
      "Custom software, websites, mobile apps, and enterprise solutions built for modern business growth.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TechVanta Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechVanta Labs",
    description:
      "Custom software, websites, mobile apps, and enterprise solutions built for modern business growth.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.png",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full overflow-x-hidden bg-white text-black antialiased">
        <div aria-hidden="true" className="site-watermark">
          <div className="site-watermark__image">
            <Image
              src="/brand/techvanta-mark.svg"
              alt=""
              fill
              sizes="(max-width: 1024px) 70vw, 720px"
              className="object-contain"
              priority={false}
            />
          </div>
        </div>
        <div className="relative z-10 flex min-h-screen flex-col">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-blue-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

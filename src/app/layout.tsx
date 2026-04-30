import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: {
    default: "TechVanta Labs",
    template: "%s | TechVanta Labs",
  },
  description: "Premium digital solutions for modern businesses.",
  applicationName: "TechVanta Labs",
  keywords: [
    "TechVanta Labs",
    "custom software",
    "web development",
    "mobile apps",
    "digital solutions",
  ],
  creator: "TechVanta Labs",
  publisher: "TechVanta Labs",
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
        <div className="flex min-h-screen flex-col">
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

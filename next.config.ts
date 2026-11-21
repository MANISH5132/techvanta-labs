import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The product was renamed from Multi-Desktop Manager to Personal Desktop Screen.
    return [
      { source: "/products/multi-desktop-manager", destination: "/products/personal-desktop-screen", permanent: true },
      { source: "/products/multi-desktop-manager/:path*", destination: "/products/personal-desktop-screen/:path*", permanent: true },
    ];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

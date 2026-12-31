import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons"],
  },
  async redirects() {
    return [
      {
        // Old GTA 6 URL Google still shows (1,116 impressions Nov 30-Dec 27, 2026)
        // now 404s; send it permanently to the live release-date page.
        source: "/gta6/release-date",
        destination: "/blog/gta-6-release-date-platforms-and-everything-confirmed",
        permanent: true,
      },
      {
        source: "/gta6",
        destination: "/gta-6",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Static, content-addressed build output — safe to cache forever.
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Public image/font/document assets — rarely change, long cache with revalidation.
        source: "/:path*.(png|jpg|jpeg|webp|avif|svg|ico|woff|woff2|pdf)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;

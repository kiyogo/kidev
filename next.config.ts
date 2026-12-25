import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/about", destination: "/manifesto", permanent: true },
      { source: "/procedure", destination: "/manifesto", permanent: true },
      { source: "/faq", destination: "/manifesto", permanent: true },
      { source: "/projects", destination: "/ecosystem", permanent: true },
      { source: "/projects/:slug*", destination: "/ecosystem", permanent: true },
      { source: "/interface", destination: "/ecosystem", permanent: true },
      { source: "/interface/:slug*", destination: "/ecosystem", permanent: true },
      { source: "/testimonials", destination: "/ecosystem", permanent: true },
      { source: "/technology", destination: "/stack", permanent: true },
      { source: "/blog", destination: "/lab", permanent: true },
      { source: "/blog/:slug*", destination: "/lab", permanent: true },
      { source: "/pricing", destination: "/connect", permanent: true },
      { source: "/contact", destination: "/connect", permanent: true },
    ];
  },
};

export default nextConfig;

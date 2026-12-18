import type { NextConfig } from "next";

const SITE = "https://quantumsystems.store";

/** The old website's domain. Once it is added to this project in Vercel, every old address lands here. */
const oldHost = [{ type: "host" as const, value: "(?:www\\.)?quantumsystems\\.tech" }];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // The site uses no camera, microphone, location or payment APIs.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
  async redirects() {
    // Old quantumsystems.tech pages go to their match here, and anything else from that domain to the home page.
    return [
      { source: "/Source%20code/sales.html", destination: `${SITE}/refurbished-laptops`, permanent: true },
      { source: "/Source%20code/serviceform.html", destination: `${SITE}/contact`, permanent: true },
      { source: "/Source%20code/salesform.html", destination: `${SITE}/contact`, permanent: true },
      { source: "/index.html", destination: SITE, permanent: true },
      { source: "/:path*", has: oldHost, destination: SITE, permanent: true },
    ];
  },
};

export default nextConfig;

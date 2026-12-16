import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com https://www.googletagmanager.com https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self'",
      "connect-src 'self' https://api.stripe.com https://api.resend.com https://www.facebook.com https://connect.facebook.net",
      "frame-src https://js.stripe.com https://hooks.stripe.com",
    ].join("; "),
  },
];

// Courses that are no longer offered. Old links and ads land on the home page.
// The ISTQB training areas (/istqb*/entrainement) stay open for paying customers.
const REMOVED_PAGES = [
  "formations/:path*",
  "formations-pro",
  "tutorat",
  "pack-anglais-ete",
  "success",
  "istqb",
  "istqb-ctal-ta",
  "istqb-ctal-tae",
];

const nextConfig: NextConfig = {
  async redirects() {
    // Old addresses of trainings that are back come first: the first match wins.
    const moved = { iso: "iso-9001", audit: "auditeur-interne-iso-9001", hse: "responsable-hse" };
    return [
      ...Object.entries(moved).map(([from, to]) => ({
        source: `/:lang(fr|en)/formations/${from}`,
        destination: `/fr/${to}`,
        permanent: false,
      })),
      ...REMOVED_PAGES.map((page) => ({
        source: `/:lang(fr|en)/${page}`,
        destination: "/fr",
        permanent: false,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

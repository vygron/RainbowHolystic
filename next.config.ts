import type { NextConfig } from "next";

// Pictures uploaded in the admin come from the checkout project
const isDev = process.env.NODE_ENV === "development";
const shop = process.env.CHECKOUT_URL || (isDev ? "http://localhost:3001" : "");

// No other website may show this one inside its own page
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  images: {
    remotePatterns: shop ? [new URL("/**", shop)] : [],
    dangerouslyAllowLocalIP: isDev, // only so that localhost pictures work on your computer
  },
  redirects: async () => [{ source: "/checkout", destination: "/#pricing", permanent: false }], // the old demo checkout
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

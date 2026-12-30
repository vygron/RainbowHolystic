import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The shop's admin gives links like /cart?add=RH-QUEST. The page itself can't change the cart, so they go to its handler.
  redirects: async () => [
    { source: "/cart", has: [{ type: "query", key: "add" }], destination: "/cart/add", permanent: false },
    // The address in order emails
    { source: "/account/orders", destination: "/account", permanent: false },
  ],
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

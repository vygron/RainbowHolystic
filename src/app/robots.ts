import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Cart, login and account pages ask search engines to skip them themselves ("noindex"). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/auth/" }, sitemap: `${siteUrl}/sitemap.xml` };
}

import type { MetadataRoute } from "next";
import { getProductPages } from "@/lib/products";
import { getPolicies } from "@/lib/shop/catalog";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, policies] = await Promise.all([getProductPages(), getPolicies()]);
  return ["/", ...products.map((p) => p.url), ...policies.map((p) => `/policies/${p.kind}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}

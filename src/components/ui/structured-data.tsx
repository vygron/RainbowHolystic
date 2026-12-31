import { siteUrl } from "@/lib/site-url";

/** Facts about the page for search engines, in their own format (schema.org). Visitors don't see it. */
export function StructuredData({ items }: { items: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": items }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

type Item = { id: string; name: string; description: string; price: number; image: string; path: string };

export const productFacts = ({ id, name, description, price, image, path }: Item) => ({
  "@type": "Product",
  sku: id,
  name,
  description,
  image: new URL(image, siteUrl).href,
  offers: { "@type": "Offer", price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: new URL(path, siteUrl).href },
});

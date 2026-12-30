import { cacheLife } from "next/cache";
import { BRAND } from "./brand";

/**
 * What this website shows from the shop's admin: products, prices, testimonials, videos and policy pages.
 * Only for server components. The same file is in RainbowHolystic/src/lib and siddhi-buddhi/lib.
 */

export type ShopProduct = {
  id: string; name: string; description: string; format: string; category: string;
  price: number; regularPrice: number | null;
  /** The lower price when it is ticked as an extra on the checkout. */
  offerPrice: number | null;
  image: string; youtubeUrl: string; instagramUrl: string;
};
export type Testimonial = { id: number; text: string; author: string; context: string; image: string; videoUrl: string };
export type Policy = { kind: string; title: string; text: string; updated: string };
export type Catalog = { products: ShopProduct[]; testimonials: Testimonial[]; policies: Policy[]; invitationVideo: string };

/**
 * Checked again at most every 15 seconds: the next visitor starts the check, and the one after sees the change.
 * When the shop doesn't answer, visitors keep seeing the last version. A build needs the shop to be running.
 */
export async function catalog(): Promise<Catalog> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 15, expire: 7 * 86400 });
  const api = process.env.API_URL;
  if (!api) throw new Error("API_URL is not set. See .env.example.");
  const response = await fetch(`${api.replace(/\/$/, "")}/api/catalog?brand=${BRAND}`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`The shop answered ${response.status} for the catalogue.`);
  return response.json() as Promise<Catalog>;
}

/** The address of YouTube's player for a video link, or "" for any other link. */
export function youtubePlayer(link: string) {
  if (!URL.canParse(link)) return "";
  const url = new URL(link), host = url.hostname.replace(/^(www|m)\./, "");
  const id = host === "youtu.be" ? url.pathname.slice(1)
    : host === "youtube.com" ? url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
    : "";
  return id && /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : "";
}

/** Splits a policy page's text: "# " starts a heading, "- " a list item, and an empty line ends a paragraph. */
export function policyBlocks(text: string) {
  const blocks: { type: "heading" | "list" | "text"; lines: string[] }[] = [];
  let open = false;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const type = /^#+\s/.test(line) ? "heading" : /^-\s/.test(line) ? "list" : "text";
    const last = blocks.at(-1);
    if (!line) open = false;
    else {
      const words = type === "text" ? line : line.replace(/^(#+|-)\s+/, "");
      if (open && last && last.type === type && type !== "heading") last.lines.push(words);
      else blocks.push({ type, lines: [words] });
      open = true;
    }
  }
  return blocks;
}

/** For generateStaticParams. A page that isn't published yet answers "not found". */
export const policyKinds = ["contact", "shipping", "refunds", "terms", "privacy"];

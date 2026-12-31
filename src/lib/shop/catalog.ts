import "server-only";
import { cacheLife } from "next/cache";
import { shopUrl } from "./api";
import { brand } from "./config";

export type ShopProduct = {
  id: string;
  name: string;
  description: string;
  format: string;
  category: string;
  /** IDs of the products inside a bundle. */
  includes: string[];
  price: number;
  /** Full price, shown crossed out. */
  regularPrice: number | null;
  /** Lower price offered as an extra at checkout. */
  offerPrice: number | null;
  image: string;
  youtubeUrl: string;
  instagramUrl: string;
};
export type ShopTestimonial = { id: number; text: string; author: string; context: string; image: string; videoUrl: string };
/** An extra the visitor can tick in the cart. */
export type ShopOffer = {
  id: string;
  /** ID of the product it adds. */
  product: string;
  title: string; text: string; price: number; regularPrice: number; format: string; image: string;
  /** It is offered when the cart holds one of these products. */
  showWith: string[];
};
/** Privacy, refunds and so on. Only pages the owner has published. */
export type ShopPolicy = { kind: string; title: string; text: string; updated: string };
export type Catalog = { products: ShopProduct[]; offers: ShopOffer[]; testimonials: ShopTestimonial[]; policies?: ShopPolicy[]; invitationVideo: string };

/**
 * Products and testimonials from the admin, refreshed about every 15 seconds.
 * Returns null when the shop isn't connected; pages then show their built-in content.
 */
export async function getCatalog(): Promise<Catalog | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 15, expire: 86_400 });
  if (!shopUrl) return null;
  try {
    const res = await fetch(`${shopUrl}/api/catalog?brand=${brand}`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`The shop answered ${res.status}`);
    return await res.json();
  } catch (error) {
    // On a live site, failing here keeps the last good page instead of going back to old prices
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Shop catalogue not reachable, using built-in content.", error);
    return null;
  }
}

export const getPolicies = async () => (await getCatalog())?.policies ?? [];

export const getOffers = async () => (await getCatalog())?.offers ?? [];

/** Pictures uploaded in the admin. The starting pictures already have better versions on this site. */
export const isUploaded = (image: string) => image.includes("/media/");

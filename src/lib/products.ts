import bridge from "@/assets/art-global-bridge.webp";
import children from "@/assets/art-global-children.webp";
import plate from "@/assets/art-global-plate.webp";
import sisters from "@/assets/art-global-sisters.webp";
import logo from "@/assets/logo.jpg";
import { productFacts } from "@/components/ui/structured-data";
import { INSTAGRAM, plans, startingProducts } from "./content";
import type { CartProduct } from "./shop/cart";
import { getCatalog, isUploaded, type ShopProduct, type ShopTestimonial } from "./shop/catalog";
import { addUrl, rupees } from "./shop/links";
import { siteUrl } from "./site-url";

/**
 * Joins the shop admin with this page's own copy. The admin decides what is sold and
 * for how much. Longer wording from content.ts is used until the admin's differs from
 * the starting text, so an edit made there always shows here.
 */

export type PlanId = "quest" | "sisters" | "bundle";
const IDS = { quest: "RH-QUEST", sisters: "RH-SISTERS", bundle: "RH-BUNDLE", ebook: "RH-AYURVEDA", plate: "RH-PLATE" } as const;

/** Addresses of the product pages: /products/rainbow-lotus-quest. Never change one once it is shared. */
const PAGES = { quest: "rainbow-lotus-quest", sisters: "divine-sisters", bundle: "family-bundle", ebook: "ayurveda-ebook", plate: "rainbow-plate" } as const;
const keyOf = (id: string) => (Object.keys(IDS) as (keyof typeof IDS)[]).find((key) => IDS[key] === id);
/** Courses added in the admin take their address from their ID. */
const slugOf = (id: string) => { const key = keyOf(id); return key ? PAGES[key] : id.toLowerCase().replace(/^rh-/, ""); };
export const productUrl = (id: string) => `/products/${slugOf(id)}`;

const DAYS = 11;

export async function getShop() {
  const catalog = await getCatalog();

  function item(key: keyof typeof IDS) {
    const start = startingProducts[key];
    const found = catalog?.products.find((p) => p.id === IDS[key]);
    const p = found ?? { ...start, youtubeUrl: "", instagramUrl: "", image: "" };
    return {
      ...p,
      id: IDS[key],
      onSale: !catalog || !!found,
      /** Set only when a new picture was uploaded in the admin. */
      picture: isUploaded(p.image) ? p.image : null,
      /** Hidden products lead to the price list instead of an empty cart. */
      href: !catalog || found ? addUrl(IDS[key]) : "/#pricing",
      nameOr: (own: string) => (p.name === start.name ? own : p.name),
      textOr: (own: string) => (p.description === start.description ? own : p.description),
    };
  }

  const quest = item("quest"), sisters = item("sisters"), bundle = item("bundle");
  const separately = quest.price + sisters.price;
  const saving = separately - bundle.price;
  const known: string[] = Object.values(IDS);

  return {
    quest, sisters, bundle, ebook: item("ebook"), plate: item("plate"),
    separately,
    saving,
    /** "₹2,999 each", or both prices when they differ. */
    singlePrices: quest.price === sisters.price ? `${rupees(quest.price)} each` : `${rupees(quest.price)} (children) or ${rupees(sisters.price)} (sisters)`,
    /** Courses added in the admin later. */
    more: (catalog?.products ?? []).filter((p) => !known.includes(p.id)),
    testimonials: catalog?.testimonials ?? null,
    invitationVideo: catalog?.invitationVideo ?? "",
  };
}

export type Shop = Awaited<ReturnType<typeof getShop>>;
export type { ShopProduct, ShopTestimonial };

export const perDay = (price: number) => rupees(Math.floor(price / DAYS) + 1);

/** The three price cards, with every amount worked out from the current prices. */
export const priceCards = (shop: Shop) =>
  plans.filter((plan) => shop[plan.id].onSale).map((plan) => {
    const p = shop[plan.id];
    const price = rupees(p.price);
    const shared = { ...plan, title: p.nameOr(plan.title), text: p.textOr(plan.text), price, href: p.href, cta: `${plan.cta} — ${price}` };
    if (plan.id === "bundle")
      return {
        ...shared,
        was: shop.saving > 0 ? `${rupees(shop.separately)} separately` : null,
        terms: `Bundle price: ${price} for both journeys · one-time · self-paced`,
        daily: `Less than ${perDay(p.price)} a day — for both of you together`,
      };
    return {
      ...shared,
      was: p.regularPrice ? `Full value: ${rupees(p.regularPrice)}` : null,
      terms: `Special price: ${price} · one-time · self-paced`,
      daily: `Less than ${perDay(p.price)} a day for ${DAYS} days`,
    };
  });

const art = { quest: children, sisters, bundle: bridge, ebook: plate, plate };

/** The foundation and what it sells, for search engines. */
export const searchFacts = (shop: Shop) => [
  {
    "@type": "Organization",
    name: "Rainbow Holystic Foundation",
    url: siteUrl,
    logo: new URL(logo.src, siteUrl).href,
    founder: { "@type": "Person", name: "Rajalaxmi Chandran" },
    sameAs: [INSTAGRAM.url],
  },
  ...(Object.keys(IDS) as (keyof typeof IDS)[])
    .filter((key) => shop[key].onSale)
    .map((key) => {
      const { id, name, description, price, picture } = shop[key];
      return productFacts({ id, name, description, price, image: picture ?? art[key].src, path: productUrl(id) });
    }),
  ...shop.more.map((p) => productFacts({ ...p, path: productUrl(p.id) })),
];

/** Everything on sale, with what its own page shows. */
export async function getProductPages() {
  const shop = await getShop();
  const own = (Object.keys(IDS) as (keyof typeof IDS)[]).filter((key) => shop[key].onSale).map((key) => {
    const { id, name, price, regularPrice, offerPrice, picture, youtubeUrl, instagramUrl, ...p } = shop[key];
    const plan = plans.find((x) => x.id === key);
    return {
      id, name, price, regularPrice, offerPrice, youtubeUrl, instagramUrl, picture: picture ?? art[key],
      kicker: plan?.audience ?? ("format" in p ? p.format : ""), text: plan ? p.textOr(plan.text) : p.description, included: plan?.included ?? [],
    };
  });
  const more = shop.more.map(({ id, name, price, regularPrice, offerPrice, youtubeUrl, instagramUrl, image, format, description }) => (
    { id, name, price, regularPrice, offerPrice, youtubeUrl, instagramUrl, picture: image, kicker: format, text: description, included: [] as string[] }
  ));
  return [...own, ...more].map((p) => ({ ...p, slug: slugOf(p.id), url: productUrl(p.id) }));
}
export type ProductPage = Awaited<ReturnType<typeof getProductPages>>[number];

/** Everything that can be bought, in the short form the cart needs. */
export async function getCartProducts(): Promise<CartProduct[]> {
  const catalog = await getCatalog();
  if (catalog) return catalog.products.map(({ id, name, format, price, regularPrice, image, includes }) => ({ id, name, format, price, regularPrice, picture: image, includes }));
  return (Object.keys(IDS) as (keyof typeof IDS)[]).map((key) => {
    const { name, price, regularPrice } = startingProducts[key];
    return { id: IDS[key], name, price, regularPrice, format: "", picture: art[key], includes: key === "bundle" ? [IDS.quest, IDS.sisters] : [] };
  });
}

import { catalog } from "./catalog";
import { shopIds } from "./content";
import { rupees } from "./shop";

const DAYS = 11;

/** The shop's products by their place on this page, with the sums the texts mention. A product hidden in the admin is undefined. */
export async function journeyShop() {
  const { products } = await catalog();
  const find = (id: string) => products.find((p) => p.id === id);
  const quest = find(shopIds.quest), sisters = find(shopIds.sisters), bundle = find(shopIds.bundle);
  const apart = quest && sisters ? quest.price + sisters.price : 0;
  const saving = bundle ? Math.max(0, apart - bundle.price) : 0;
  const single = [quest, sisters].flatMap((p) => p ?? []);
  const samePrice = single.every((p) => p.price === single[0].price && p.regularPrice === single[0].regularPrice);
  const full = (regular: number | null, price: number) => (regular && regular > price ? ` (full value ${rupees(regular)})` : "");

  /** "Special price ₹2,999 each (full value ₹4,999)", or each price by name when they differ. */
  const singleLine = !single.length ? ""
    : samePrice ? `Special price ${rupees(single[0].price)}${single.length > 1 ? " each" : ""}${full(single[0].regularPrice, single[0].price)}`
    : single.map((p) => `${p.name} ${rupees(p.price)}${full(p.regularPrice, p.price)}`).join(" · ");
  const bundleLine = bundle ? `Bundle price ${rupees(bundle.price)} for both journeys` : "";

  /** Shown as extras of the checkout while the admin offers them there. */
  const extras = products.filter((p) => p.offerPrice !== null && !Object.values(shopIds).includes(p.id));
  const others = products.filter((p) => !Object.values(shopIds).includes(p.id) && !extras.includes(p));

  return { quest, sisters, bundle, apart, saving, singleLine, bundleLine, extras, others };
}

export type JourneyShop = Awaited<ReturnType<typeof journeyShop>>;

export const perDay = (price: number) => rupees(Math.ceil(price / DAYS));
export const days = DAYS;

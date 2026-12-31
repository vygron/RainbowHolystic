"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { startCheckout } from "./actions";
import type { ShopOffer } from "./catalog";

/** A product in the short form the cart needs. */
export type CartProduct = {
  id: string; name: string; format: string; price: number; picture: string | StaticImageData;
  /** Full price, shown crossed out. */
  regularPrice: number | null;
  includes: string[];
};

/** The cart is a list of product IDs kept in this browser. Prices always come from the shop. */
const KEY = "cart";
/** IDs of the ticked offers. */
const OFFERS = "cart-offers";
/** The checkout shows the same number. */
const MOST_OFFERS = 2;
const CHANGED = "cart-changed";

function read(key = KEY) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return ""; // storage can be blocked in private windows
  }
}

function subscribe(update: () => void) {
  window.addEventListener(CHANGED, update);
  window.addEventListener("storage", update); // other tabs
  return () => {
    window.removeEventListener(CHANGED, update);
    window.removeEventListener("storage", update);
  };
}

function write(ids: string[], key = KEY) {
  try {
    localStorage.setItem(key, ids.join(","));
  } catch {
    // The cart then stays empty; the visitor can still message us to order
  }
  window.dispatchEvent(new Event(CHANGED));
}

const toIds = (saved: string) => saved.split(",").filter(Boolean);

export const addToCart = (id: string) => write([...new Set([...toIds(read()), id])]);
export const removeFromCart = (id: string) => write(toIds(read()).filter((x) => x !== id));
export function emptyCart() {
  write([]);
  write([], OFFERS);
}
export const tickOffer = (id: string, on: boolean) => write([...toIds(read(OFFERS)).filter((x) => x !== id), ...(on ? [id] : [])], OFFERS);

/** null until the browser has loaded the cart. */
export function useCart(): string[] | null {
  const saved = useSyncExternalStore(subscribe, () => read(), () => null);
  return saved === null ? null : toIds(saved);
}

const useTicked = () => toIds(useSyncExternalStore(subscribe, () => read(OFFERS), () => ""));

/** Everything the cart page does. `items` is null until the browser has loaded the cart. */
export function useCartPage(products: CartProduct[], allOffers: ShopOffer[]) {
  const ids = useCart();
  const ticked = useTicked();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Buy buttons open /cart?add=ID
  useEffect(() => {
    const url = new URL(window.location.href);
    const asked = url.searchParams.get("add")?.toUpperCase();
    if (!asked) return;
    const added = products.find((p) => p.id === asked);
    if (added) addToCart(added.id);
    window.history.replaceState(null, "", url.pathname); // so a refresh doesn't add it again
  }, [products]);

  // Coming back from the checkout with the Back button
  useEffect(() => {
    const ready = () => setBusy(false);
    window.addEventListener("pageshow", ready);
    return () => window.removeEventListener("pageshow", ready);
  }, []);

  // A bundle already holds these, so they are never charged twice
  const found = ids?.map((id) => products.find((p) => p.id === id)).filter((p) => !!p) ?? null;
  const included = new Set(found?.flatMap((p) => p.includes));
  const extra = ids?.filter((id) => included.has(id)).join() ?? "";
  useEffect(() => {
    for (const id of toIds(extra)) removeFromCart(id);
  }, [extra]);
  const items = found?.filter((p) => !included.has(p.id)) ?? null;

  // The same choice the checkout makes: never something the visitor already has
  const owned = new Set(items?.flatMap((p) => [p.id, ...p.includes]));
  const offers = allOffers
    .filter((o) => !owned.has(o.product) && o.showWith.some((id) => items?.some((p) => p.id === id)))
    .slice(0, MOST_OFFERS)
    .map((o) => ({ ...o, ticked: ticked.includes(o.id) }));
  const added = offers.filter((o) => o.ticked);

  async function checkOut() {
    setBusy(true);
    setError("");
    const result = await startCheckout((items ?? []).map((p) => p.id), added.map((o) => o.id)).catch(() => ({ error: "We couldn’t open the checkout. Please check your connection and try again.", go: undefined }));
    if (result.go) return window.location.assign(result.go);
    setBusy(false);
    setError(result.error ?? "");
  }

  const lines = [...(items ?? []), ...added];
  const sum = (of: (p: (typeof lines)[number]) => number) => lines.reduce((n, p) => n + of(p), 0);
  return { items, offers, lines, total: sum((p) => p.price), fullPrice: sum((p) => Math.max(p.price, p.regularPrice ?? 0)), busy, error, checkOut };
}

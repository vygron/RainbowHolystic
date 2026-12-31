/** Puts this product in the cart and shows the cart. */
export const addUrl = (id: string) => `/cart?add=${id}`;

/** The cart has a browser tab of its own. Use as `target` on a plain <a>. */
export const CART_TAB = "cart";

/** Only pages of this site may be opened after logging in. */
export const safeNext = (next: string | undefined) => (next && /^\/(?![/\\])/.test(next) ? next : "/account");

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

/** The video ID in any usual YouTube address, or null. */
export const youtubeId = (url: string) =>
  url.match(/^https?:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{6,})/)?.[1] ?? null;

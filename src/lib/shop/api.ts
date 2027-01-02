import "server-only";

/** Address of the checkout project. Not set on a live site = the shop is not connected yet. */
export const checkoutUrl = (process.env.CHECKOUT_URL || (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "")).replace(/\/$/, "");

// Older installations host the API and checkout together.
export const apiUrl = (process.env.API_URL || (process.env.NODE_ENV === "development" ? "http://localhost:3003" : checkoutUrl)).replace(/\/$/, "");

/** An error the checkout wants the visitor to see. */
export class ShopError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

type Options = { token?: string; body?: Record<string, string>; method?: "GET" | "POST" };

export async function callShop<T>(path: string, { token, body, method = "POST" }: Options = {}): Promise<T> {
  if (!apiUrl) throw new ShopError("Accounts are not open yet. Please check back soon.", 503);
  const res = await fetch(apiUrl + path, {
    method,
    headers: { "Content-Type": "application/json", ...(process.env.SHOP_API_KEY && { "x-shop-key": process.env.SHOP_API_KEY }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new ShopError(result.error ?? "Something went wrong. Please try again.", res.status);
  return result;
}

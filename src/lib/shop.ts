import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { BRAND } from "./brand";

/**
 * This website's server talks to the shop (checkout-api) here: login, cart, account and checkout.
 * Only for pages and route handlers. The same file is in RainbowHolystic/src/lib and siddhi-buddhi/lib.
 *
 * Logging in happens on one page for all websites. It sends the visitor back to /auth/callback with a code,
 * which this server swaps for a login token. The token stays in a private cookie.
 */

const LOGIN = "shop_login", ATTEMPT = "shop_login_attempt";

function setting(name: "API_URL" | "CHECKOUT_URL" | "SITE_URL" | "SHOP_API_KEY") {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. See .env.example.`);
  return name === "SHOP_API_KEY" ? value : value.replace(/\/$/, "");
}

class ShopError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function shop<T>(path: string, { token, body }: { token?: string; body?: Record<string, string> } = {}): Promise<T> {
  const response = await fetch(setting("API_URL") + path, {
    method: body ? "POST" : "GET",
    headers: { "x-shop-key": setting("SHOP_API_KEY"), ...(body && { "content-type": "application/json" }), ...(token && { authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new ShopError(response.status, `${path} answered ${response.status}: ${await response.text()}`);
  return response.json() as Promise<T>;
}

export const redirectTo = (address: string) => new Response(null, { status: 303, headers: { Location: address, "Cache-Control": "no-store" } });

const privateCookie = (maxAge: number) => ({ httpOnly: true, sameSite: "lax" as const, secure: setting("SITE_URL").startsWith("https:"), path: "/", maxAge });

const savedLogin = async () => (await cookies()).get(LOGIN)?.value ?? "";

/* ---------- login ---------- */

/** An address on this website, or the cart when it leads anywhere else. */
function ownAddress(path: string | null) {
  const site = setting("SITE_URL");
  if (path?.startsWith("/") && URL.canParse(path, site)) {
    const url = new URL(path, site);
    if (url.origin === new URL(site).origin) return url.href;
  }
  return `${site}/cart`;
}

const callback = () => `${setting("SITE_URL")}/auth/callback`;

/** Sends the visitor to the login page. Someone already logged in on another of our websites comes straight back, unless `again` is set. */
export async function startLogin(next: string | null, again = false) {
  const verifier = randomBytes(32).toString("base64url"), state = randomBytes(16).toString("base64url");
  (await cookies()).set(ATTEMPT, JSON.stringify({ verifier, state, next: ownAddress(next) }), privateCookie(3600));
  return redirectTo(`${setting("API_URL")}/sso/authorize?${new URLSearchParams({
    client: BRAND, redirect_uri: callback(), state, code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256", ...(again && { prompt: "login" }),
  })}`);
}

/** The visitor is back from the login page. */
export async function finishLogin(params: URLSearchParams) {
  const jar = await cookies();
  try {
    const attempt = JSON.parse(jar.get(ATTEMPT)?.value ?? "{}") as Partial<Record<"verifier" | "state" | "next", string>>;
    const code = params.get("code");
    if (!code || !attempt.verifier || !attempt.next || !attempt.state || attempt.state !== params.get("state")) throw new Error("The login answer doesn't belong to this browser.");
    const { token } = await shop<{ token: string }>("/api/sso/token", { body: { client: BRAND, code, code_verifier: attempt.verifier, redirect_uri: callback() } });
    jar.set(LOGIN, token, privateCookie(30 * 86400));
    jar.delete(ATTEMPT);
    return redirectTo(attempt.next);
  } catch (error) {
    console.error("Login failed.", error);
    return redirectTo("/cart?problem=login");
  }
}

/** Logs out of all our websites in this browser. */
export async function logOut() {
  const token = await savedLogin();
  try {
    if (token) await shop("/api/customer/logout", { token, body: {} });
  } catch (error) {
    console.error("Could not log out.", error);
    return redirectTo("/account?problem=shop");
  }
  (await cookies()).delete(LOGIN);
  return redirectTo("/");
}

/* ---------- cart and account ---------- */

/** Does something for the logged-in customer. Anyone else logs in first and then continues at `next`. */
async function asCustomer(next: string, work: (token: string) => Promise<Response>) {
  const token = await savedLogin();
  if (!token) return startLogin(next);
  try {
    return await work(token);
  } catch (error) {
    if (error instanceof ShopError && error.status === 401) return startLogin(next);
    console.error(error);
    return redirectTo(`/cart?problem=${error instanceof ShopError && error.status === 404 ? "product" : "shop"}`);
  }
}

export const addToCart = (id: string) =>
  asCustomer(`/cart/add?${new URLSearchParams({ add: id })}`, async (token) => {
    await shop("/api/customer/cart/add", { token, body: { id } });
    return redirectTo("/cart");
  });

export const removeFromCart = (id: string) =>
  asCustomer("/cart", async (token) => {
    await shop("/api/customer/cart/remove", { token, body: { id } });
    return redirectTo("/cart");
  });

/** Hands the saved cart to the shared checkout. The ticket in the address works once, for one minute. */
export const openCheckout = () =>
  asCustomer("/cart", async (token) => {
    const { items } = await shop<Cart>("/api/customer/cart", { token });
    if (!items.length) return redirectTo("/cart");
    const { ticket } = await shop<{ ticket: string }>("/api/checkout/start", { token, body: { brand: BRAND, items: items.map((p) => p.id).join(","), offers: "" } });
    return redirectTo(`${setting("CHECKOUT_URL")}/checkout/enter?${new URLSearchParams({ ticket })}`);
  });

export type Cart = { items: { id: string; brand: "rainbow" | "siddhi"; name: string; format: string; price: number; regularPrice?: number; image: string }[]; total: number };

export type Account = {
  name: string; email: string;
  orders: { number: number; date: string; demo: boolean; total: number; posted: string | null; tracking: string; items: { name: string; price: number }[]; links: { name: string; url: string }[] }[];
};

/** For pages: what the customer may see, "login" when nobody is logged in, or "down" when the shop doesn't answer. */
async function read<T>(path: string): Promise<T | "login" | "down"> {
  const token = await savedLogin();
  if (!token) return "login";
  try {
    return await shop<T>(path, { token });
  } catch (error) {
    unstable_rethrow(error); // Next.js stops a prefetch this way
    if (error instanceof ShopError && error.status === 401) return "login";
    console.error(error);
    return "down";
  }
}

export const readCart = () => read<Cart>("/api/customer/cart");
export const readAccount = () => read<Account>("/api/customer/me");

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const problems: Record<string, string> = {
  login: "We couldn’t log you in. Please try again.",
  product: "That product isn’t available any more.",
  shop: "Something went wrong on our side. Please try again in a moment.",
};

import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { callShop, ShopError, checkoutUrl } from "./api";

const COOKIE = "account";

export type CustomerOrder = {
  number: number; date: string; demo: boolean; total: number; shipping: number; coupon: string; discount: number;
  name: string; phone: string; payment: string | null;
  /** Empty when nothing has to be posted. */
  address: string;
  /** When the printed books were posted, and how to follow them. */
  posted: string | null; tracking: string;
  items: { name: string; price: number; format: string; image: string }[];
  /** Courses and files to open. Empty until the order is paid. */
  links: { name: string; url: string }[];
};
export type Address = { id: number; label: string; address: string; city: string; state: string; pin: string; isDefault: boolean };
export type Customer = { name: string; email: string; phone: string; hasPassword: boolean; addresses: Address[]; orders: CustomerOrder[] };

export const sessionToken = async () => (await cookies()).get(COOKIE)?.value;

export async function keepSession(token: string) {
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 30 * 86_400 });
}

export const dropSession = async () => (await cookies()).delete(COOKIE);

/** The logged-in customer, or null when they need to log in. One request per page, however often it is called. */
export const currentCustomer = cache(async (): Promise<Customer | null> => {
  const token = await sessionToken();
  if (!token) return null;
  try {
    const customer = await callShop<Customer>("/api/customer/me", { token, method: "GET" });
    for (const item of customer.orders.flatMap((o) => o.items)) if (item.image) item.image = checkoutUrl + item.image;
    return customer;
  } catch (error) {
    if (error instanceof ShopError && error.status === 401) return null;
    throw error;
  }
});

/** For account pages. Anyone else logs in first, then comes back to `page`. */
export const requireCustomer = async (page: string) => (await currentCustomer()) ?? redirect(`/login?next=${encodeURIComponent(page)}`);

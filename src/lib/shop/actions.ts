"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { callShop, ShopError, checkoutUrl } from "./api";
import { brand, support } from "./config";
import { safeNext } from "./links";
import { dropSession, keepSession, sessionToken } from "./session";

/** `go` is where the browser should open next. */
export type FormState = { error?: string; ok?: string; go?: string };

const typed = (form: FormData, name: string) => String(form.get(name) ?? "");

async function attempt(work: () => Promise<FormState>): Promise<FormState> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof ShopError) return { error: error.message };
    console.error(error);
    return { error: "We couldn’t reach the shop. Please try again in a moment." };
  }
}

export async function logIn(_: FormState, form: FormData) {
  return attempt(async () => {
    const { token } = await callShop<{ token: string }>("/api/customer/login", { body: { email: typed(form, "email"), password: typed(form, "password") } });
    await keepSession(token);
    return { go: safeNext(typed(form, "next")) };
  });
}

export async function signUp(_: FormState, form: FormData) {
  return attempt(async () => {
    const { token } = await callShop<{ token: string }>("/api/customer/signup", {
      body: { name: typed(form, "name"), email: typed(form, "email"), password: typed(form, "password") },
    });
    await keepSession(token);
    return { go: safeNext(typed(form, "next")) };
  });
}

export async function forgotPassword(_: FormState, form: FormData) {
  return attempt(async () => {
    await callShop("/api/customer/forgot", { body: { brand, email: typed(form, "email") } });
    return { ok: "If that email has an account, a link is on its way. It works for one hour. Please also look in your spam folder." };
  });
}

export async function resetPassword(_: FormState, form: FormData) {
  return attempt(async () => {
    const { token } = await callShop<{ token: string }>("/api/customer/reset", { body: { token: typed(form, "token"), password: typed(form, "password") } });
    await keepSession(token);
    return { go: "/account" };
  });
}

/**
 * "Checkout" in the cart. The checkout only opens with the one-time ticket we get here,
 * so nobody can enter it by typing its address.
 */
export async function startCheckout(items: string[], offers: string[]) {
  return attempt(async () => {
    if (!checkoutUrl) return { go: support.href }; // not connected yet, so orders go through a message
    const { ticket } = await callShop<{ ticket: string }>("/api/checkout/start", { token: await sessionToken(), body: { brand, items: items.join(","), offers: offers.join(",") } });
    return { go: `${checkoutUrl}/checkout/enter?ticket=${encodeURIComponent(ticket)}` };
  });
}

export async function saveDetails(_: FormState, form: FormData) {
  return attempt(async () => {
    await callShop("/api/customer/profile", { token: await sessionToken(), body: { name: typed(form, "name"), phone: typed(form, "phone") } });
    refresh();
    return { ok: "Your details are saved." };
  });
}

export async function saveAddress(_: FormState, form: FormData) {
  return attempt(async () => {
    const names = ["id", "label", "address", "city", "state", "pin", "isDefault"];
    await callShop("/api/customer/addresses", { token: await sessionToken(), body: Object.fromEntries(names.map((name) => [name, typed(form, name)])) });
    refresh();
    return { ok: "Address saved." };
  });
}

export async function removeAddress(_: FormState, form: FormData) {
  return attempt(async () => {
    await callShop("/api/customer/addresses/remove", { token: await sessionToken(), body: { id: typed(form, "id") } });
    refresh();
    return {};
  });
}

export async function changePassword(_: FormState, form: FormData) {
  return attempt(async () => {
    const { token } = await callShop<{ token: string }>("/api/customer/password", {
      token: await sessionToken(),
      body: { current: typed(form, "current"), password: typed(form, "password") },
    });
    await keepSession(token);
    return { ok: "Password saved. Your other devices have been logged out." };
  });
}

export async function logOut() {
  const token = await sessionToken();
  if (token) await callShop("/api/customer/logout", { token }).catch(console.error);
  await dropSession();
  redirect("/");
}

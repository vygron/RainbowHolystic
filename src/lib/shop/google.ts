import "server-only";
import { cookies } from "next/headers";
import { safeNext } from "./links";

/** Remembers one Google login while the visitor is away at Google. */
const COOKIE = "google_login";

export async function keepGoogleLogin({ verifier, next }: { verifier: string; next: string }) {
  const value = new URLSearchParams({ verifier, next }).toString();
  (await cookies()).set(COOKIE, value, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/auth", maxAge: 600 });
}

export async function takeGoogleLogin() {
  const jar = await cookies();
  const saved = new URLSearchParams(jar.get(COOKIE)?.value);
  jar.delete({ name: COOKIE, path: "/auth" });
  return { verifier: saved.get("verifier"), next: safeNext(saved.get("next") ?? undefined) };
}

import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { callShop } from "@/lib/shop/api";
import { brand } from "@/lib/shop/config";
import { keepGoogleLogin } from "@/lib/shop/google";
import { safeNext } from "@/lib/shop/links";

/** "Continue with Google" opens this: /auth/google?next=/account */
export async function GET(request: NextRequest) {
  const next = safeNext(request.nextUrl.searchParams.get("next") ?? undefined);
  const google = await callShop<{ url: string; verifier: string }>("/api/customer/google/start", { body: { brand } }).catch((error) => {
    console.error(error);
    return null;
  });
  if (!google) redirect(`/login?error=google-off&next=${encodeURIComponent(next)}`);
  await keepGoogleLogin({ verifier: google.verifier, next });
  redirect(google.url);
}

import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { callShop } from "@/lib/shop/api";
import { takeGoogleLogin } from "@/lib/shop/google";
import { keepSession } from "@/lib/shop/session";

/** Google and Supabase send the visitor back here. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const { verifier, next } = await takeGoogleLogin();
  const session = code && verifier ? await finish(code, verifier) : null;
  if (!session) redirect(`/login?error=google&next=${encodeURIComponent(next)}`);
  await keepSession(session.token);
  redirect(next);
}

const finish = (code: string, verifier: string) =>
  callShop<{ token: string }>("/api/customer/google/finish", { body: { code, verifier } }).catch((error) => {
    console.error(error);
    return null;
  });

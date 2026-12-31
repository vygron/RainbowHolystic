import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccountForm } from "@/components/account/account-form";
import { AuthShell } from "@/components/account/auth-shell";
import { GoogleButton } from "@/components/account/google-button";
import { logIn } from "@/lib/shop/actions";
import { safeNext } from "@/lib/shop/links";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> };

const problems: Record<string, string> = {
  "google-off": "Google login isn’t available right now. Please use your email and password.",
  google: "Google login didn’t finish. Please try again, or use your email and password.",
};

export default function LoginPage({ searchParams }: Props) {
  return (
    <AuthShell title="Log in" text="Your courses, books and orders are waiting. One account works on Rainbow Holystic and Siddhi Buddhi.">
      <Suspense fallback={<p>Loading…</p>}>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function LoginForm({ searchParams }: Props) {
  const search = await searchParams;
  const next = safeNext([search.next].flat()[0]);
  const code = [search.error].flat()[0] ?? "";
  const problem = Object.hasOwn(problems, code) ? problems[code] : null;
  return (
    <>
      {problem && <p role="alert" className="shop-error mb-5">{problem}</p>}
      <GoogleButton next={next} />
      <AccountForm
        action={logIn}
        submit="Log in"
        fields={[
          { name: "email", label: "Email", type: "email", autoComplete: "username" },
          { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
        ]}
      >
        <input type="hidden" name="next" value={next} />
      </AccountForm>
      <p className="shop-note">New here? <Link href={`/signup?next=${encodeURIComponent(next)}`}>Create an account</Link></p>
      <p className="shop-note"><Link href="/forgot-password">Forgot your password?</Link> If you joined with Google, use the Google button above.</p>
    </>
  );
}

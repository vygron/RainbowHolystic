import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccountForm } from "@/components/account/account-form";
import { AuthShell } from "@/components/account/auth-shell";
import { GoogleButton } from "@/components/account/google-button";
import { signUp } from "@/lib/shop/actions";
import { safeNext } from "@/lib/shop/links";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default function SignupPage({ searchParams }: Props) {
  return (
    <AuthShell title="Create an account" text="Keep everything you buy in one place. The same account works on Rainbow Holystic and Siddhi Buddhi.">
      <Suspense fallback={<p>Loading…</p>}>
        <SignupForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function SignupForm({ searchParams }: Props) {
  const next = safeNext([(await searchParams).next].flat()[0]);
  return (
    <>
      <GoogleButton next={next} />
      <AccountForm
        action={signUp}
        submit="Create account"
        fields={[
          { name: "name", label: "Your name", autoComplete: "name" },
          { name: "email", label: "Email", type: "email", autoComplete: "username" },
          { name: "password", label: "Password", type: "password", autoComplete: "new-password", hint: "At least 10 characters." },
        ]}
      >
        <input type="hidden" name="next" value={next} />
      </AccountForm>
      <p className="shop-note">Already have an account? <Link href={`/login?next=${encodeURIComponent(next)}`}>Log in</Link></p>
    </>
  );
}

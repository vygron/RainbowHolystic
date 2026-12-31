import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccountForm } from "@/components/account/account-form";
import { AuthShell } from "@/components/account/auth-shell";
import { resetPassword } from "@/lib/shop/actions";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

type Props = { searchParams: Promise<{ token?: string | string[] }> };

/** Opened from the link in the "forgot password" email. */
export default function ResetPasswordPage({ searchParams }: Props) {
  return (
    <AuthShell title="Choose a new password" text="You’ll be logged in here, and logged out on your other devices.">
      <Suspense fallback={<p>Loading…</p>}><ResetForm searchParams={searchParams} /></Suspense>
      <p className="shop-note">Link not working? <Link href="/forgot-password">Ask for a new one</Link></p>
    </AuthShell>
  );
}

async function ResetForm({ searchParams }: Props) {
  const token = [(await searchParams).token].flat()[0] ?? "";
  return (
    <AccountForm action={resetPassword} submit="Save new password" fields={[{ name: "password", label: "New password", type: "password", autoComplete: "new-password", hint: "At least 10 characters." }]}>
      <input type="hidden" name="token" value={token} />
    </AccountForm>
  );
}

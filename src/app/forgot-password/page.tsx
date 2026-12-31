import type { Metadata } from "next";
import Link from "next/link";
import { AccountForm } from "@/components/account/account-form";
import { AuthShell } from "@/components/account/auth-shell";
import { forgotPassword } from "@/lib/shop/actions";
import { support } from "@/lib/shop/config";

export const metadata: Metadata = { title: "Forgot your password?", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Forgot your password?" text="Type the email address of your account. We’ll send you a link to choose a new password.">
      <AccountForm action={forgotPassword} submit="Send me the link" fields={[{ name: "email", label: "Email", type: "email", autoComplete: "username" }]} />
      <p className="shop-note"><Link href="/login">Back to log in</Link></p>
      <p className="shop-note">No email after a few minutes? <a href={support.href} target="_blank" rel="noopener noreferrer">{support.label}</a></p>
    </AuthShell>
  );
}

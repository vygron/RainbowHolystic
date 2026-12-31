import type { Metadata } from "next";
import { AccountForm } from "@/components/account/account-form";
import { changePassword, saveDetails } from "@/lib/shop/actions";
import { requireCustomer } from "@/lib/shop/session";

export const metadata: Metadata = { title: "My profile" };

export default async function ProfilePage() {
  const { name, email, phone, hasPassword } = await requireCustomer("/account/profile");
  return (
    <>
      <h1 className="shop-section-title">My profile</h1>
      <section className="shop-card">
        <h2 className="shop-card-title">My details</h2>
        <p className="mb-5 [overflow-wrap:anywhere]"><span className="shop-soft">Email, used to log in</span><br /><strong>{email}</strong></p>
        <AccountForm
          action={saveDetails}
          submit="Save details"
          fields={[
            { name: "name", label: "Full name", autoComplete: "name", value: name },
            { name: "phone", label: "Phone / WhatsApp number, with country code", type: "tel", autoComplete: "tel", inputMode: "tel", value: phone, hint: "Filled in for you at the checkout." },
          ]}
        />
      </section>
      <section className="shop-card">
        <h2 className="shop-card-title">{hasPassword ? "Change my password" : "Add a password"}</h2>
        {!hasPassword && <p className="mb-4">You log in with Google. Add a password if you also want to log in with your email.</p>}
        <AccountForm
          action={changePassword}
          submit={hasPassword ? "Change password" : "Add password"}
          fields={[
            ...(hasPassword ? [{ name: "current", label: "Current password", type: "password", autoComplete: "current-password" }] : []),
            { name: "password", label: "New password", type: "password", autoComplete: "new-password", hint: "At least 10 characters. Your other devices will be logged out." },
          ]}
        />
      </section>
    </>
  );
}

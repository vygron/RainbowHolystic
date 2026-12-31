import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountHero } from "@/components/account/account-hero";
import { AccountMenu } from "@/components/account/account-menu";
import { PageFrame } from "@/components/layout/page-frame";
import { support } from "@/lib/shop/config";
import "@/styles/shop.css";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

/** Every page inside checks the login itself with requireCustomer(). */
export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <PageFrame>
      <div className="shop">
        <div className="shop-hero"><div className="shop-wrap"><Suspense fallback={<p className="shop-hello">Opening your account…</p>}><AccountHero /></Suspense></div></div>
        <div className="shop-wrap shop-account">
          <div className="shop-side">
            <Suspense><AccountMenu /></Suspense>
            <p className="shop-help">Need help? <a href={support.href} target="_blank" rel="noopener noreferrer">{support.label}</a></p>
          </div>
          <main className="shop-column">{children}</main>
        </div>
      </div>
    </PageFrame>
  );
}

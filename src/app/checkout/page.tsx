import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Brand } from "@/components/brand";
import { CheckoutFlow } from "./checkout-flow";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="wrap flex h-19 items-center justify-between gap-4">
          <Brand note="Secure checkout" />
          <Link href="/" className="py-2 font-semibold hover:text-lotus">← Back</Link>
        </div>
      </header>
      <main className="pb-20">
        <p className="bg-butter px-5 py-3 text-center text-base">
          <strong>Demo checkout</strong> — this page shows exactly how checkout will work. No real payment is taken here.
        </p>
        <Suspense fallback={<p className="wrap py-20 text-center">Opening checkout…</p>}>
          <CheckoutFlow />
        </Suspense>
      </main>
    </>
  );
}

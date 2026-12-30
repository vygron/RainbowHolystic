import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { LoginPrompt, Notice, ShopPage } from "@/components/shop-page";
import { problems, readCart, rupees } from "@/lib/shop";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage({ searchParams }: PageProps<"/cart">) {
  return (
    <ShopPage title="Your cart">
      <Suspense fallback={<p>Opening your cart…</p>}>
        <Problem searchParams={searchParams} />
        <Items />
      </Suspense>
    </ShopPage>
  );
}

async function Problem({ searchParams }: Pick<PageProps<"/cart">, "searchParams">) {
  const { problem } = await searchParams;
  return typeof problem === "string" && Object.hasOwn(problems, problem) ? <Notice>{problems[problem]}</Notice> : null;
}

async function Items() {
  const cart = await readCart();
  if (cart === "login") return <LoginPrompt next="/cart">Log in or sign up to save journeys in your cart and check out.</LoginPrompt>;
  if (cart === "down") return <Notice>{problems.shop}</Notice>;
  if (!cart.items.length)
    return (
      <>
        <p>Your cart is empty.</p>
        <Link href="/#pricing" className="btn btn-primary mt-6">See the journeys &amp; prices</Link>
      </>
    );

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-line border-y border-line">
        {cart.items.map((p) => (
          <li key={p.id} className="flex items-center gap-4 py-5">
            {p.image && <Image src={p.image} alt="" width={80} height={96} unoptimized className="h-24 w-20 shrink-0 rounded-xl object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-snug">{p.name}</p>
              <p className="text-base text-lake-soft">{p.format}{p.brand === "siddhi" && " · from Siddhi Buddhi"}</p>
              <form action="/cart/remove" method="post">
                <button name="id" value={p.id} aria-label={`Remove ${p.name}`} className="py-1 text-base font-semibold text-lotus underline">Remove</button>
              </form>
            </div>
            <p className="text-right leading-tight">
              <strong className="block">{rupees(p.price)}</strong>
              {!!p.regularPrice && p.regularPrice > p.price && <s className="text-base text-lake-soft">{rupees(p.regularPrice)}</s>}
            </p>
          </li>
        ))}
      </ul>
      <section aria-label="Total" className="rounded-3xl bg-water p-7">
        <p className="flex items-baseline justify-between gap-4"><span>Total</span><strong className="text-3xl">{rupees(cart.total)}</strong></p>
        <p className="mt-2 text-base text-lake-soft">Coupons and any delivery cost are added at checkout.</p>
        <form action="/checkout" method="post">
          <button className="btn btn-primary mt-5 w-full">Checkout</button>
        </form>
        <Link href="/#pricing" className="mt-4 block text-center text-base font-semibold underline">Keep browsing</Link>
      </section>
    </div>
  );
}

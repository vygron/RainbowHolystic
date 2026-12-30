import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginPrompt, Notice, ShopPage } from "@/components/shop-page";
import { problems, readAccount, rupees } from "@/lib/shop";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

const day = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });

export default function AccountPage() {
  return (
    <ShopPage title="Your account">
      <Suspense fallback={<p>Opening your account…</p>}>
        <Details />
      </Suspense>
    </ShopPage>
  );
}

async function Details() {
  const account = await readAccount();
  if (account === "login") return <LoginPrompt next="/account">Log in to see your orders and open your journeys.</LoginPrompt>;
  if (account === "down") return <Notice>{problems.shop}</Notice>;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p><strong>{account.name}</strong><span className="block text-base text-lake-soft">{account.email}</span></p>
        <form action="/logout" method="post"><button className="btn btn-outline min-h-11">Log out</button></form>
      </div>
      <h2 className="mt-12 mb-5 text-2xl">Your orders</h2>
      {!account.orders.length && <p>You have no orders yet.</p>}
      <ul className="grid gap-5">
        {account.orders.map((o) => (
          <li key={o.number} className="rounded-3xl bg-water p-6 sm:p-7">
            <p className="flex flex-wrap justify-between gap-x-4 font-semibold"><span>Order {o.number} · {day.format(new Date(o.date))}</span><span>{rupees(o.total)}</span></p>
            {o.demo && <p className="text-base">Demo order: nothing was paid.</p>}
            <ul className="mt-2 text-base">{o.items.map((i) => <li key={i.name}>{i.name}</li>)}</ul>
            {o.posted && <p className="mt-2 text-base">Posted on {day.format(new Date(o.posted))}{o.tracking && ` · Tracking: ${o.tracking}`}</p>}
            {!!o.links.length && (
              <div className="mt-4 flex flex-wrap gap-3">
                {o.links.map((l) => <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open {l.name}</a>)}
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

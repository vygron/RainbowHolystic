"use client";

import { LockKeyhole, ShieldCheck, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { removeFromCart, useCartPage, type CartProduct } from "@/lib/shop/cart";
import type { ShopOffer } from "@/lib/shop/catalog";
import { browse } from "@/lib/shop/config";
import { rupees } from "@/lib/shop/links";
import { CartOffers } from "./cart-offers";

export function CartView({ products, offers: allOffers }: { products: CartProduct[]; offers: ShopOffer[] }) {
  const { items, offers, lines, total, fullPrice, busy, error, checkOut } = useCartPage(products, allOffers);
  if (!items) return <p className="shop-card">Opening your cart…</p>;
  if (!items.length)
    return (
      <div className="shop-card shop-empty">
        <span className="shop-empty-icon"><ShoppingBag aria-hidden size={30} /></span>
        <h2>Your cart is empty</h2>
        <p>Choose something lovely and it will wait for you here.</p>
        <Link href={browse.href} className="shop-btn">{browse.label}</Link>
      </div>
    );

  const saved = fullPrice - total;
  const checkout = (
    <button type="button" onClick={checkOut} disabled={busy} className="shop-btn">
      <LockKeyhole aria-hidden size={18} />{busy ? "Opening checkout…" : "Checkout"}
    </button>
  );

  return (
    <div className="shop-split">
      <div className="shop-column">
        <section aria-label="Items" className="shop-card">
          <ul className="shop-lines">
            {items.map((p) => {
              const was = p.regularPrice && p.regularPrice > p.price ? p.regularPrice : null;
              const inside = p.includes.map((id) => products.find((x) => x.id === id)?.name).filter(Boolean);
              return (
                <li key={p.id} className="shop-line">
                  <Image src={p.picture} alt="" width={96} height={116} className="shop-line-picture" />
                  <div>
                    <p><strong>{p.name}</strong></p>
                    <p className="shop-soft">{p.format}{inside.length > 0 && <><br />Includes {inside.join(" and ")}</>}</p>
                    <p className="shop-line-price"><strong>{rupees(p.price)}</strong>{was && <> <s>{rupees(was)}</s> <span className="shop-saving">{Math.round((1 - p.price / was) * 100)}% off</span></>}</p>
                    <button type="button" onClick={() => removeFromCart(p.id)} aria-label={`Remove ${p.name}`} className="shop-text-btn">Remove</button>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href={browse.href} className="shop-link">Keep shopping</Link>
        </section>
        {offers.length > 0 && <CartOffers offers={offers} />}
      </div>

      <aside aria-labelledby="price-title" className="shop-sticky">
        <div className="shop-card">
          <h2 id="price-title" className="shop-card-title">Price details</h2>
          <dl className="shop-prices" aria-live="polite">
            <div><dt>Price ({lines.length} {lines.length === 1 ? "item" : "items"})</dt><dd>{rupees(fullPrice)}</dd></div>
            {saved > 0 && <div><dt>Discount</dt><dd className="shop-saving">−{rupees(saved)}</dd></div>}
            <div className="shop-prices-total"><dt>Total</dt><dd>{rupees(total)}</dd></div>
          </dl>
          {saved > 0 && <p className="shop-saved">You save {rupees(saved)} on this order</p>}
          {lines.some((p) => /printed|physical/i.test(p.format)) && <p className="shop-soft mt-3">Shipping for printed books is added at checkout.</p>}
          <div className="shop-checkout-wide">{checkout}</div>
          <p role="alert" className="shop-error mt-4">{error}</p>
        </div>
        <p className="shop-trust"><ShieldCheck aria-hidden size={22} />You can check everything once more before you pay.</p>
      </aside>

      <div className="shop-bottom-bar">
        <p><span className="shop-soft">Total</span><strong>{rupees(total)}</strong></p>
        {checkout}
      </div>
    </div>
  );
}

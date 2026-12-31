"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import { emptyCart, useCart } from "@/lib/shop/cart";
import { CART_TAB } from "@/lib/shop/links";

export function CartLink() {
  const count = useCart()?.length ?? 0;

  // The checkout sends buyers back with ?ordered=1
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("ordered")) return;
    emptyCart();
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  return (
    <a href="/cart" target={CART_TAB} aria-label={`View cart, ${count} ${count === 1 ? "item" : "items"}`} className="relative grid size-12 shrink-0 place-items-center rounded-full bg-water hover:text-lotus">
      <ShoppingBag aria-hidden size={22} />
      {count > 0 && <span className="absolute -top-1 -right-1 grid h-6 min-w-6 place-items-center rounded-full bg-lotus px-1 text-sm font-bold text-white">{count}</span>}
    </a>
  );
}

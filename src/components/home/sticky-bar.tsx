"use client";

import { useEffect, useState } from "react";
import { BuyLink } from "@/components/products/buy-link";
import { rupees } from "@/lib/shop/links";

/** Phone-only purchase bar. Appears once the hero buttons have scrolled away. */
export function StickyBar({ price, href }: { price: number; href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-actions");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="wrap flex items-center justify-between gap-4 py-2.5">
        <p className="text-base leading-snug">
          <strong className="block">Your child was born divine · {rupees(price)}</strong>
          <span className="text-lake-soft">11 days · 300+ divine families</span>
        </p>
        <BuyLink href={href} className="btn btn-primary min-h-12 shrink-0 px-5">Begin</BuyLink>
      </div>
    </div>
  );
}

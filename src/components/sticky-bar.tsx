"use client";

import { useEffect, useState } from "react";
import { AddToCart } from "./add-to-cart";

/** Phone-only purchase bar. Appears once the hero buttons have scrolled away. */
export function StickyBar() {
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
          <strong className="block">Both journeys · ₹4,999</strong>
          <span className="text-lake-soft">Save ₹999 · bundle price</span>
        </p>
        <AddToCart journey="bundle" className="btn-primary min-h-12 px-5">Add to cart</AddToCart>
      </div>
    </div>
  );
}

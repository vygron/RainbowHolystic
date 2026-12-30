"use client";

import { CircleUserRound, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/content";
import { Brand } from "./brand";

const round = "grid size-12 shrink-0 place-items-center rounded-full bg-water hover:text-lotus";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-19 items-center justify-between gap-2 lg:gap-6">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-7 text-base font-semibold lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 hover:text-lotus">
              {item.label}
            </Link>
          ))}
          <Link href="/#pricing" className="btn btn-primary min-h-11">Begin the journey</Link>
        </nav>
        <div className="flex items-center gap-2 max-lg:ml-auto">
          <Link href="/account" aria-label="Your account" title="Your account" className={`${round} max-lg:hidden`}><CircleUserRound aria-hidden /></Link>
          <Link href="/cart" aria-label="Your cart" title="Your cart" className={round}><ShoppingBag aria-hidden /></Link>
        </div>
        <button
          type="button"
          className={`${round} lg:hidden`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden"
      >
        <div className="wrap grid gap-1 py-4">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2.5 text-xl font-semibold">
              {item.label}
            </Link>
          ))}
          <Link href="/account" onClick={() => setOpen(false)} className="py-2.5 text-xl font-semibold">Your account</Link>
          <Link href="/#pricing" onClick={() => setOpen(false)} className="btn btn-primary mt-3">Begin the journey</Link>
        </div>
      </nav>
    </header>
  );
}

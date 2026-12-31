"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/content";
import { Brand } from "./brand";
import { CartLink } from "@/components/cart/cart-link";

/** `account` is the "Log in" or "My account" link, which only the server can choose. */
export function SiteMenu({ account }: { account: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-19 items-center justify-between gap-3 xl:gap-6">
        <div className="mr-auto"><Brand /></div>
        <nav aria-label="Main" className="hidden items-center gap-6 text-base font-semibold xl:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 hover:text-lotus">
              {item.label}
            </Link>
          ))}
          {account}
          <Link href="/#pricing" className="btn btn-primary min-h-11">Begin Your Child’s Journey</Link>
        </nav>
        <CartLink />
        <button
          type="button"
          className="grid size-12 place-items-center rounded-full bg-water xl:hidden"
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
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-b border-line bg-white shadow-lg xl:hidden"
      >
        <div className="wrap grid gap-1 py-4">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2.5 text-xl font-semibold">
              {item.label}
            </Link>
          ))}
          <div className="py-2.5 text-xl font-semibold">{account}</div>
          <Link href="/#pricing" onClick={() => setOpen(false)} className="btn btn-primary mt-3">Begin Your Child’s Journey</Link>
        </div>
      </nav>
    </header>
  );
}

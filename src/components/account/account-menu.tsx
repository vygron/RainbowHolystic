"use client";

import { BookOpen, House, LogOut, MapPin, Package, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { logOut } from "@/lib/shop/actions";

const pages = [
  { href: "/account", label: "Overview", Icon: House },
  { href: "/account/orders", label: "My orders", Icon: Package },
  { href: "/account/library", label: "My library", Icon: BookOpen },
  { href: "/account/addresses", label: "Addresses", Icon: MapPin },
  { href: "/account/profile", label: "Profile", Icon: UserRound },
];

export function AccountMenu() {
  const path = usePathname();
  const menu = useRef<HTMLElement>(null);

  // On phones the menu is a row that you swipe, so bring the current page into view
  useEffect(() => {
    const here = menu.current?.querySelector("[aria-current]");
    if (here) menu.current?.scrollBy({ left: here.getBoundingClientRect().left - menu.current.getBoundingClientRect().left - 48 });
  }, [path]);

  return (
    <nav ref={menu} aria-label="My account" className="shop-card shop-menu">
      <ul>
        {pages.map(({ href, label, Icon }) => {
          const here = href === "/account" ? path === href : path.startsWith(href);
          return <li key={href}><Link href={href} aria-current={here ? "page" : undefined}><Icon aria-hidden size={20} />{label}</Link></li>;
        })}
        <li><form action={logOut}><button type="submit"><LogOut aria-hidden size={20} />Log out</button></form></li>
      </ul>
    </nav>
  );
}

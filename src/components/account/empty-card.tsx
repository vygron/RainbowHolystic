import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { browse } from "@/lib/shop/config";

export function EmptyCard({ Icon, title, text }: { Icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="shop-card shop-empty">
      <span className="shop-empty-icon"><Icon aria-hidden size={30} /></span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Link href={browse.href} className="shop-btn">{browse.label}</Link>
    </div>
  );
}

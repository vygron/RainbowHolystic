import { Check } from "lucide-react";
import type { Shop } from "@/lib/products";
import { rupees } from "@/lib/shop/links";

export function Heading({ kicker, children, lede, light }: { kicker?: string; children: React.ReactNode; lede?: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">
      {kicker && <p className={light ? "mb-3 font-semibold text-sun" : "kicker"}>{kicker}</p>}
      <h2 className="h2">{children}</h2>
      {lede && <div className="mt-5 grid gap-4 text-xl leading-relaxed">{lede}</div>}
    </div>
  );
}

export function CheckList({ items, tone = "text-lotus" }: { items: string[]; tone?: string }) {
  return (
    <ul className="grid content-start gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden size={22} strokeWidth={2.5} className={`mt-1 shrink-0 ${tone}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Words of a buy button, always with today's price. */
export const cta = {
  quest: (shop: Shop) => `Begin Your Divine Child’s Journey — ${rupees(shop.quest.price)}`,
  bundle: (shop: Shop) => `Journey Together — ${rupees(shop.bundle.price)}`,
  sisters: (shop: Shop) => `Begin My Journey — ${rupees(shop.sisters.price)}`,
};

/** The sun within, with a cloud passing over it. */
export function SunWithin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 250" aria-hidden className={className}>
      <g className="sun-rays" stroke="#f8bf45" strokeWidth="9" strokeLinecap="round">
        {Array.from({ length: 16 }, (_, i) => <line key={i} x1="160" y1={i % 2 ? 44 : 37} x2="160" y2="52" transform={`rotate(${i * 22.5} 160 125)`} />)}
      </g>
      <circle cx="160" cy="125" r="60" fill="#f8bf45" />
      <path className="sun-cloud" d="M92 214c-22 0-38-14-38-33s15-33 35-33c6-22 25-36 48-36 25 0 45 16 50 39 24-2 43 11 43 32 0 18-15 31-35 31Z" fill="#fff" fillOpacity=".93" />
    </svg>
  );
}

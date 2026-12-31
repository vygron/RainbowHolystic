import Image from "next/image";
import Link from "next/link";
import type { ProductPage } from "@/lib/products";
import { rupees } from "@/lib/shop/links";

/** A small card that opens the product's page. */
export function ProductCard({ product: p }: { product: ProductPage }) {
  return (
    <Link href={p.url} className="group flex h-full flex-col rounded-3xl bg-water p-4">
      <Image src={p.picture} alt="" width={700} height={525} sizes="(max-width: 640px) 92vw, 360px" className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_58%]" />
      <span className="mt-4 px-2 font-display text-xl leading-tight font-semibold group-hover:underline">{p.name}</span>
      <strong className="mt-auto px-2 pt-3 pb-1">{rupees(p.price)}</strong>
    </Link>
  );
}

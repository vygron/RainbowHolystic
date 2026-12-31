import Image from "next/image";
import type { Shop, ShopProduct } from "@/lib/products";
import { addUrl, rupees } from "@/lib/shop/links";
import { BuyLink } from "./buy-link";
import { DetailsLink } from "./details-link";

/** YouTube and Instagram previews set in the shop admin. */
export function PreviewLinks({ product }: { product: Pick<ShopProduct, "name" | "youtubeUrl" | "instagramUrl"> }) {
  const links = [["YouTube", product.youtubeUrl], ["Instagram", product.instagramUrl]].filter(([, url]) => url);
  if (!links.length) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-5">
      {links.map(([place, url]) => (
        <a key={place} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Preview ${product.name} on ${place}`} className="py-1 font-semibold text-lotus underline underline-offset-4">
          Preview on {place}
        </a>
      ))}
    </p>
  );
}

/** Courses added in the shop admin after this page was made. */
export function MoreCourses({ courses }: { courses: ShopProduct[] }) {
  return (
    <div className="mt-16">
      <h3 className="text-3xl">More from Rajalaxmi</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <article key={c.id} className="flex flex-col rounded-3xl bg-white p-7">
            <Image src={c.image} alt="" width={700} height={525} className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <p className="mt-5 font-semibold text-lotus">{c.format}</p>
            <h4 className="mt-1 font-display text-2xl leading-tight font-semibold">{c.name}</h4>
            <p className="mt-3 whitespace-pre-line">{c.description}</p>
            <PreviewLinks product={c} />
            <DetailsLink id={c.id} name={c.name} />
            <p className="mt-auto pt-5"><strong className="text-3xl">{rupees(c.price)}</strong> {c.regularPrice && <s>{rupees(c.regularPrice)}</s>}</p>
            <BuyLink href={addUrl(c.id)} aria-label={`Add to cart: ${c.name}`} className="btn btn-primary mt-4">Add to cart</BuyLink>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Something offered as an extra on the checkout page, or sold alone when it has no offer. */
export function CheckoutExtra({ kicker, product }: { kicker: string; product: Shop["ebook"] }) {
  if (!product.onSale) return null;
  const { name, description, price, offerPrice, href } = product;
  return (
    <article className="rounded-3xl bg-white p-7 sm:p-8">
      {offerPrice && <p className="font-semibold text-lotus">{kicker}</p>}
      <h3 className="mt-1 text-2xl">{name}</h3>
      <p className="mt-3 whitespace-pre-line">{description}</p>
      <PreviewLinks product={product} />
      <DetailsLink id={product.id} name={name} />
      {offerPrice ? (
        <p className="mt-4"><strong className="text-xl">{rupees(offerPrice)} on the checkout page</strong> {offerPrice < price && <s>{rupees(price)} regular</s>}</p>
      ) : (
        <p className="mt-4 flex flex-wrap items-center gap-5"><strong className="text-xl">{rupees(price)}</strong><BuyLink href={href} aria-label={`Add to cart: ${name}`} className="btn btn-primary">Add to cart</BuyLink></p>
      )}
    </article>
  );
}

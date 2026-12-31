import { Check, Plus } from "lucide-react";
import Image from "next/image";
import { tickOffer } from "@/lib/shop/cart";
import type { ShopOffer } from "@/lib/shop/catalog";
import { rupees } from "@/lib/shop/links";

/** Small extras to add with one tap. The choice goes along to the checkout, where it can still be changed. */
export function CartOffers({ offers }: { offers: (ShopOffer & { ticked: boolean })[] }) {
  return (
    <fieldset className="shop-card shop-offers">
      <legend className="sr-only">Goes well with your order</legend>
      <h2 aria-hidden className="shop-card-title">Goes well with your order</h2>
      {offers.map((o) => (
        <label key={o.id} className="shop-offer">
          <input type="checkbox" className="sr-only" checked={o.ticked} onChange={(e) => tickOffer(o.id, e.target.checked)} />
          <Image src={o.image} alt="" width={80} height={96} className="shop-line-picture" />
          <span className="shop-offer-text">
            <strong>{o.title}</strong>
            <span className="shop-soft">{o.text}</span>
            <span className="shop-line-price"><strong>{rupees(o.price)}</strong>{o.regularPrice > o.price && <> <s>{rupees(o.regularPrice)}</s> <span className="shop-saving">Save {rupees(o.regularPrice - o.price)}</span></>}</span>
          </span>
          <span aria-hidden className="shop-offer-add">{o.ticked ? <><Check size={18} strokeWidth={3} />Added</> : <><Plus size={18} strokeWidth={3} />Add</>}</span>
        </label>
      ))}
    </fieldset>
  );
}

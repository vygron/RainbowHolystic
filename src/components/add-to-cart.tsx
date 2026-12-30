import { shopIds, type ProductId } from "@/lib/content";

/** Saves a journey in the customer's cart, after logging in. A form, so browsers never add one by prefetching a link. */
export function AddToCart({ journey, className, children }: { journey: ProductId; className: string; children: React.ReactNode }) {
  return (
    <form action="/cart/add" method="post" className="contents">
      <button name="add" value={shopIds[journey]} className={`btn ${className}`}>{children}</button>
    </form>
  );
}

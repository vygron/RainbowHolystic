/** Saves a product of the shop in the customer's cart, after logging in. A form, so browsers never add one by prefetching a link. */
export function AddToCart({ id, label, className, children }: { id: string; label?: string; className: string; children: React.ReactNode }) {
  return (
    <form action="/cart/add" method="post" className="contents">
      <button name="add" value={id} aria-label={label} className={`btn ${className}`}>{children}</button>
    </form>
  );
}

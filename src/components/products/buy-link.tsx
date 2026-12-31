import { CART_TAB } from "@/lib/shop/links";

/** A buy button. It adds the product and opens the cart in the cart's own tab. */
export function BuyLink({ href, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  // A product hidden in the admin links to the price list on this page instead
  return <a href={href} target={href.startsWith("/cart") ? CART_TAB : undefined} {...rest} />;
}

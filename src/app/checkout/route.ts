import { shopIds, type ProductId } from "@/lib/content";
import { addToCart, openCheckout, redirectTo } from "@/lib/shop";

/** There is no checkout page here. The cart's button opens the shared checkout. */
export const POST = () => openCheckout();

/** Old links, such as /checkout?journey=bundle, put that journey in the cart. */
export function GET(request: Request) {
  const journey = new URL(request.url).searchParams.get("journey") ?? "";
  return Object.hasOwn(shopIds, journey) ? addToCart(shopIds[journey as ProductId]) : redirectTo("/cart");
}

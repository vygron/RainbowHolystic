import { addToCart, redirectTo } from "@/lib/shop";

const add = (id: unknown) => (typeof id === "string" && id ? addToCart(id) : redirectTo("/cart"));

/** From an "Add to cart" button. */
export const POST = async (request: Request) => add((await request.formData().catch(() => null))?.get("add"));

/** After logging in, and from the links that the shop's admin gives for each product: /cart?add=ID */
export const GET = (request: Request) => add(new URL(request.url).searchParams.get("add"));

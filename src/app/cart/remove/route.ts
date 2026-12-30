import { redirectTo, removeFromCart } from "@/lib/shop";

export async function POST(request: Request) {
  const id = (await request.formData().catch(() => null))?.get("id");
  return typeof id === "string" && id ? removeFromCart(id) : redirectTo("/cart");
}

import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { PageFrame } from "@/components/layout/page-frame";
import { getCartProducts } from "@/lib/products";
import { getOffers } from "@/lib/shop/catalog";
import "@/styles/shop.css";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default async function CartPage() {
  const [products, offers] = await Promise.all([getCartProducts(), getOffers()]);
  return (
    <PageFrame>
      <main className="shop">
        <div className="shop-wrap shop-page">
          <h1>Your cart</h1>
          <CartView products={products} offers={offers} />
        </div>
      </main>
    </PageFrame>
  );
}

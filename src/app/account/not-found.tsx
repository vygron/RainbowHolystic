import Link from "next/link";

export default function AccountNotFound() {
  return (
    <section className="shop-card">
      <h1 className="shop-section-title">We couldn’t find that</h1>
      <p className="mt-2 mb-4">This order or page isn’t in your account.</p>
      <Link href="/account/orders" className="shop-btn">See my orders</Link>
    </section>
  );
}

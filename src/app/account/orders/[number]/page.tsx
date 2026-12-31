import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LibraryList } from "@/components/account/library-list";
import { OrderStatus } from "@/components/account/order-card";
import { OrderItems } from "@/components/account/order-items";
import { OrderProgress } from "@/components/account/order-progress";
import { support } from "@/lib/shop/config";
import { rupees } from "@/lib/shop/links";
import { longDate } from "@/lib/shop/orders";
import { requireCustomer } from "@/lib/shop/session";

export const metadata: Metadata = { title: "Order details" };

export default async function OrderPage({ params }: PageProps<"/account/orders/[number]">) {
  const { number } = await params;
  const { orders } = await requireCustomer(`/account/orders/${encodeURIComponent(number)}`);
  const order = orders.find((o) => String(o.number) === number); // only ever this customer's own orders
  if (!order) notFound();
  const { items, links, address, name, phone, payment, shipping, coupon, discount, total, demo, date } = order;

  return (
    <>
      <Link href="/account/orders" className="shop-link"><ChevronLeft aria-hidden size={18} />My orders</Link>
      <div className="shop-order-title">
        <h1 className="shop-section-title">Order {number}</h1>
        <OrderStatus order={order} />
        <p className="shop-soft">{longDate(date)}</p>
      </div>

      {links.length > 0 && <section className="shop-card"><h2 className="shop-card-title">Ready to open</h2><LibraryList links={links} /></section>}
      <section className="shop-card"><h2 className="shop-card-title">Progress</h2><OrderProgress order={order} /></section>
      <section className="shop-card"><h2 className="shop-card-title">Items</h2><OrderItems items={items} /></section>

      <div className="shop-pair">
        <section className="shop-card">
          <h2 className="shop-card-title">{address ? "Delivery address" : "Ordered by"}</h2>
          <p><strong>{name}</strong>{address && <><br />{address}</>}<br />{phone}</p>
        </section>
        <section className="shop-card">
          <h2 className="shop-card-title">Price details</h2>
          <dl className="shop-prices">
            <div><dt>Items ({items.length})</dt><dd>{rupees(total - shipping + discount)}</dd></div>
            {discount > 0 && <div><dt>Coupon {coupon}</dt><dd>−{rupees(discount)}</dd></div>}
            {shipping > 0 && <div><dt>Shipping</dt><dd>{rupees(shipping)}</dd></div>}
            <div className="shop-prices-total"><dt>{demo ? "Total" : "Total paid"}</dt><dd>{rupees(total)}</dd></div>
          </dl>
          {payment && <p className="shop-soft mt-3">Payment number: {payment}</p>}
        </section>
      </div>

      <section className="shop-card">
        <h2 className="shop-card-title">Need help with this order?</h2>
        <p className="mb-4">Tell us your order number, {number}, and we’ll put it right.</p>
        <a href={support.href} target="_blank" rel="noopener noreferrer" className="shop-btn shop-btn-plain">{support.label}</a>
      </section>
    </>
  );
}

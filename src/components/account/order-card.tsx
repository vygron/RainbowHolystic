import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { rupees } from "@/lib/shop/links";
import { longDate, orderStatus } from "@/lib/shop/orders";
import type { CustomerOrder } from "@/lib/shop/session";
import { OrderItems } from "./order-items";

/** One order in a list. */
export function OrderCard({ order }: { order: CustomerOrder }) {
  const { number, date, total, items } = order;
  return (
    <article aria-label={`Order ${number}`} className="shop-card shop-order">
      <dl>
        <div><dt>Ordered on</dt><dd>{longDate(date)}</dd></div>
        <div><dt>Total</dt><dd>{rupees(total)}</dd></div>
        <div><dt>Order number</dt><dd>{number}</dd></div>
      </dl>
      <div className="shop-order-body">
        <OrderStatus order={order} />
        <OrderItems items={items} />
        <Link href={`/account/orders/${number}`} className="shop-link" aria-label={`See details of order ${number}`}>See details<ChevronRight aria-hidden size={18} /></Link>
      </div>
    </article>
  );
}

export function OrderStatus({ order }: { order: CustomerOrder }) {
  const { label, look } = orderStatus(order);
  return <p className={`shop-tag shop-tag-${look}`}>{label}</p>;
}

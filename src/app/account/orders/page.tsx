import { Package } from "lucide-react";
import type { Metadata } from "next";
import { EmptyCard } from "@/components/account/empty-card";
import { OrderCard } from "@/components/account/order-card";
import { requireCustomer } from "@/lib/shop/session";

export const metadata: Metadata = { title: "My orders" };

export default async function OrdersPage() {
  const { orders } = await requireCustomer("/account/orders");
  return (
    <>
      <h1 className="shop-section-title">My orders</h1>
      {orders.length ? orders.map((o) => <OrderCard key={o.number} order={o} />) : <EmptyCard Icon={Package} title="No orders yet" text="Orders you place while logged in are kept here." />}
    </>
  );
}

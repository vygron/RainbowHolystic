import { BookOpen, ChevronRight, MapPin, Package, UserRound } from "lucide-react";
import Link from "next/link";
import { EmptyCard } from "@/components/account/empty-card";
import { LibraryList } from "@/components/account/library-list";
import { OrderCard } from "@/components/account/order-card";
import { libraryOf } from "@/lib/shop/orders";
import { requireCustomer } from "@/lib/shop/session";

const count = (n: number, one: string, many: string) => (n ? `${n} ${n === 1 ? one : many}` : `No ${many} yet`);

export default async function AccountPage() {
  const { orders, addresses, phone } = await requireCustomer("/account");
  const library = libraryOf(orders);
  const tiles = [
    { href: "/account/orders", title: "My orders", text: count(orders.length, "order", "orders"), Icon: Package },
    { href: "/account/library", title: "My library", text: library.length ? `${library.length} ready to open` : "Your courses and books", Icon: BookOpen },
    { href: "/account/addresses", title: "Addresses", text: count(addresses.length, "address", "addresses"), Icon: MapPin },
    { href: "/account/profile", title: "Profile", text: phone ? "Name, phone and password" : "Add your phone number", Icon: UserRound },
  ];
  return (
    <>
      <h1 className="sr-only">My account</h1>
      <ul className="shop-tiles">
        {tiles.map(({ href, title, text, Icon }) => (
          <li key={href}><Link href={href} className="shop-card"><span className="shop-tile-icon"><Icon aria-hidden size={24} /></span><span><strong>{title}</strong><span className="shop-soft">{text}</span></span></Link></li>
        ))}
      </ul>
      {library.length > 0 && (
        <section className="shop-card">
          <h2 className="shop-card-title">Ready to open</h2>
          <LibraryList links={library.slice(0, 3)} />
          {library.length > 3 && <Link href="/account/library" className="shop-link mt-3">See everything<ChevronRight aria-hidden size={18} /></Link>}
        </section>
      )}
      {orders.length > 0 ? (
        <section className="shop-column">
          <h2 className="shop-section-title">Latest order</h2>
          <OrderCard order={orders[0]} />
        </section>
      ) : (
        <EmptyCard Icon={Package} title="No orders yet" text="Your courses, books and orders will be kept here when you buy while logged in." />
      )}
    </>
  );
}

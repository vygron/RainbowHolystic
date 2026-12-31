import type { Metadata } from "next";
import { AddressBook } from "@/components/account/address-book";
import { requireCustomer } from "@/lib/shop/session";

export const metadata: Metadata = { title: "My addresses" };

export default async function AddressesPage() {
  const { addresses } = await requireCustomer("/account/addresses");
  return (
    <>
      <div>
        <h1 className="shop-section-title">My addresses</h1>
        <p className="shop-soft mt-1">For printed books. The checkout fills in your default address for you.</p>
      </div>
      <AddressBook addresses={addresses} />
    </>
  );
}

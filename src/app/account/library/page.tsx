import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { EmptyCard } from "@/components/account/empty-card";
import { LibraryList } from "@/components/account/library-list";
import { libraryOf } from "@/lib/shop/orders";
import { requireCustomer } from "@/lib/shop/session";

export const metadata: Metadata = { title: "My library" };

export default async function LibraryPage() {
  const { orders } = await requireCustomer("/account/library");
  const library = libraryOf(orders);
  return (
    <>
      <h1 className="shop-section-title">My library</h1>
      {library.length ? (
        <section className="shop-card"><LibraryList links={library} /></section>
      ) : (
        <EmptyCard Icon={BookOpen} title="Nothing to open yet" text="Courses and digital books appear here as soon as they are ready for you." />
      )}
    </>
  );
}

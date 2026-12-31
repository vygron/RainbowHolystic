import Link from "next/link";
import { productUrl } from "@/lib/products";

export const DetailsLink = ({ id, name }: { id: string; name: string }) => (
  <Link href={productUrl(id)} aria-label={`See everything about ${name}`} className="mt-3 inline-block py-1 font-semibold underline underline-offset-4">See everything inside</Link>
);

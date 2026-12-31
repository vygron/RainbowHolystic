import { ExternalLink } from "lucide-react";
import type { CustomerOrder } from "@/lib/shop/session";

export function LibraryList({ links }: Pick<CustomerOrder, "links">) {
  return (
    <ul className="shop-library">
      {links.map((l) => <li key={l.url}><h3>{l.name}</h3><a href={l.url} className="shop-btn" aria-label={`Open ${l.name}`}>Open<ExternalLink aria-hidden size={18} /></a></li>)}
    </ul>
  );
}

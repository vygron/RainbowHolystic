import Link from "next/link";
import { getPolicies } from "@/lib/shop/catalog";

/** Links to the published policy pages, for the footer. */
export async function PolicyLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  const policies = await getPolicies().catch(() => []); // a footer must never break a page
  if (!policies.length) return null;
  return (
    <nav aria-label="Policies">
      <ul className={className}>
        {policies.map(({ kind, title }) => <li key={kind}><Link href={`/policies/${kind}`} className={linkClassName}>{title}</Link></li>)}
      </ul>
    </nav>
  );
}

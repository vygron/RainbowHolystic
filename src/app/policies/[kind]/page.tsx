import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/layout/page-frame";
import { PolicyText } from "@/components/policies/policy-text";
import { getPolicies } from "@/lib/shop/catalog";
import { longDate } from "@/lib/shop/orders";
import "@/styles/shop.css";

type Props = { params: Promise<{ kind: string }> };

export const generateStaticParams = () => ["contact", "shipping", "refunds", "terms", "privacy"].map((kind) => ({ kind }));

async function find({ params }: Props) {
  const { kind } = await params;
  return (await getPolicies()).find((p) => p.kind === kind);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const policy = await find(props);
  return policy ? { title: policy.title, alternates: { canonical: `/policies/${policy.kind}` } } : { title: "Page not found" };
}

/** Written and published in the shop admin. */
export default async function PolicyPage(props: Props) {
  const policy = await find(props);
  if (!policy) notFound();
  return (
    <PageFrame>
      <main className="shop">
        <div className="shop-wrap shop-page">
          <article className="shop-card shop-policy">
            <h1>{policy.title}</h1>
            <PolicyText text={policy.text} />
            <p className="shop-soft">Last updated on {longDate(policy.updated)}</p>
          </article>
        </div>
      </main>
    </PageFrame>
  );
}

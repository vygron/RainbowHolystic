import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopPage } from "@/components/shop-page";
import { catalog, policyBlocks, policyKinds } from "@/lib/catalog";

type Props = PageProps<"/policies/[kind]">;

const find = async ({ params }: Props) => {
  const { kind } = await params;
  return (await catalog()).policies.find((p) => p.kind === kind);
};

export const generateStaticParams = () => policyKinds.map((kind) => ({ kind }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await find(props))?.title ?? "Page not found" };
}

/** A policy page, written and published in the shop's admin. */
export default async function PolicyPage(props: Props) {
  const policy = await find(props);
  if (!policy) notFound();
  return (
    <ShopPage title={policy.title}>
      <div className="max-w-[70ch] space-y-5 break-words">
        {policyBlocks(policy.text).map(({ type, lines }, i) =>
          type === "heading" ? <h2 key={i} className="pt-4 text-2xl">{lines[0]}</h2>
          : type === "list" ? <ul key={i} className="list-disc space-y-1 pl-6">{lines.map((line, n) => <li key={n}>{line}</li>)}</ul>
          : <p key={i} className="whitespace-pre-line">{lines.join("\n")}</p>,
        )}
      </div>
    </ShopPage>
  );
}

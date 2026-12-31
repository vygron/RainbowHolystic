import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList } from "@/components/home/parts";
import { PageFrame } from "@/components/layout/page-frame";
import { BuyLink } from "@/components/products/buy-link";
import { PreviewLinks } from "@/components/products/courses";
import { ProductCard } from "@/components/products/product-card";
import { productFacts, StructuredData } from "@/components/ui/structured-data";
import { Video } from "@/components/ui/video";
import { stories } from "@/lib/content";
import { getProductPages } from "@/lib/products";
import { getCatalog } from "@/lib/shop/catalog";
import { addUrl, rupees, youtubeId } from "@/lib/shop/links";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getProductPages()).map(({ slug }) => ({ slug }));

async function find({ params }: Props) {
  const { slug } = await params;
  const all = await getProductPages();
  return { product: all.find((p) => p.slug === slug), others: all.filter((p) => p.slug !== slug).slice(0, 3) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { product } = await find(props);
  if (!product) return { title: "Page not found" };
  return { title: product.name, description: product.text.slice(0, 160), alternates: { canonical: product.url } };
}

export default async function ProductPage(props: Props) {
  const { product: p, others } = await find(props);
  if (!p) notFound();
  const catalog = await getCatalog();
  const words = catalog ? catalog.testimonials.filter((t) => t.text && !t.videoUrl).map((t) => ({ quote: t.text, by: t.author })) : stories;
  const image = typeof p.picture === "string" ? p.picture : p.picture.src;
  const playable = youtubeId(p.youtubeUrl);
  const off = p.regularPrice && p.regularPrice > p.price ? Math.round((1 - p.price / p.regularPrice) * 100) : 0;
  return (
    <PageFrame>
      <main>
        <StructuredData items={[productFacts({ ...p, description: p.text, image, path: p.url })]} />
        <div className="bg-water pt-6 pb-14 md:pb-20">
          <div className="wrap">
            <Link href="/#pricing" className="inline-block py-2 font-semibold underline underline-offset-4">All journeys</Link>
            <div className="mt-4 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
              <Image src={p.picture} alt="" width={1120} height={1120} sizes="(max-width: 1024px) 92vw, 560px" preload className="aspect-square w-full rounded-[2rem] bg-white object-cover object-[50%_58%]" />
              <div>
                {p.kicker && <p className="font-semibold text-lotus">{p.kicker}</p>}
                <h1 className="mt-1 text-4xl sm:text-5xl">{p.name}</h1>
                <p className="mt-5 text-xl leading-relaxed whitespace-pre-line">{p.text}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
                  <strong className="text-4xl leading-tight">{rupees(p.price)}</strong>
                  {off > 0 && <><s className="text-lake-soft">{rupees(p.regularPrice!)}</s><span className="font-semibold text-lotus">{off}% off</span></>}
                </p>
                <p className="mt-1 text-base text-lake-soft">One-time payment, no subscription.</p>
                {p.offerPrice && p.offerPrice < p.price && <p className="mt-2 font-semibold">{rupees(p.offerPrice)} when you add it to a journey in your cart.</p>}
                <BuyLink href={addUrl(p.id)} className="btn btn-primary mt-6 w-full sm:w-auto sm:px-12">Add to cart</BuyLink>
                <PreviewLinks product={playable ? { ...p, youtubeUrl: "" } : p} />
                <p className="mt-6 text-base text-lake-soft">Digital journeys are final sale. If you ever have an access problem, we will fix it for you.</p>
              </div>
            </div>
          </div>
        </div>

        {(p.included.length > 0 || playable) && (
          <section className="section">
            <div className={`wrap grid items-start gap-12 ${p.included.length && playable ? "lg:grid-cols-2" : "max-w-3xl"}`}>
              {p.included.length > 0 && <div><h2 className="mb-6 text-3xl">What’s inside</h2><CheckList items={p.included} /></div>}
              {playable && <div><h2 className="mb-6 text-3xl">See a preview</h2><Video url={p.youtubeUrl} title={`Preview of ${p.name}`} /></div>}
            </div>
          </section>
        )}

        {words.length > 0 && (
          <section className="section bg-butter">
            <div className="wrap">
              <h2 className="text-3xl">What our divine families say</h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-3">
                {words.slice(0, 3).map(({ quote, by }) => (
                  <li key={quote} className="rounded-3xl bg-white p-7"><blockquote>“{quote}”</blockquote>{by && <p className="mt-4 text-base font-semibold text-lotus">{by}</p>}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="text-3xl">You may also like</h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((o) => <li key={o.id}><ProductCard product={o} /></li>)}</ul>
            </div>
          </section>
        )}
      </main>
    </PageFrame>
  );
}

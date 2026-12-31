import { X } from "lucide-react";
import Image from "next/image";
import { BuyLink } from "@/components/products/buy-link";
import { bonuses, easierWay, forYouIf, littleWins, notRequired, stories } from "@/lib/content";
import type { Shop } from "@/lib/products";
import { rupees } from "@/lib/shop/links";
import { CheckList, cta, Heading } from "./parts";

type Story = { quote: string; by: string; context: string; image?: string };

function Quotes({ items, label }: { items: Story[]; label: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="swipe gap-6 md:columns-2 lg:columns-3">
      {items.map((s, i) => (
        <figure key={i} className="break-inside-avoid rounded-3xl md:mb-6 border border-line bg-white p-7">
          {s.image && <Image src={s.image} alt="" width={700} height={700} className="mb-5 h-auto w-full rounded-2xl" />}
          {s.quote && <blockquote className={`whitespace-pre-line ${s.quote.length < 90 ? "text-2xl font-semibold leading-snug" : ""}`}>{s.quote}</blockquote>}
          <figcaption className="mt-4 text-base leading-snug"><strong className="block text-lotus">{s.by}</strong>{s.context}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Stories({ shop }: { shop: Shop }) {
  const saved: Story[] = shop.testimonials
    ? shop.testimonials.filter((t) => !t.videoUrl).map((t) => ({ quote: t.text && `“${t.text}”`, by: t.author, context: t.context, image: t.image }))
    : stories.map((s) => ({ ...s, quote: `“${s.quote}”` }));
  const isMother = (s: Story) => /^mother/i.test(s.by);
  const sisters = saved.filter((s) => !isMother(s));
  const mothers = [...littleWins, ...saved.filter((s) => isMother(s) && !littleWins.some((win) => win.quote === s.quote))];
  return (
    <section id="stories" className="section">
      <div className="wrap">
        <Heading
          kicker="From our divine families"
          lede={<p>Real hearts. Real homes. Real blooming — shared with love by divine mothers and Divine Sisters, and kept anonymous to protect their families’ privacy.</p>}
        >
          Divine families are already blossoming
        </Heading>
        <h3 className="mb-6 text-2xl">Little wins from divine children &amp; their mothers</h3>
        <Quotes label="Stories from mothers" items={mothers} />
        {sisters.length > 0 && (
          <>
            <h3 className="mt-14 mb-6 text-2xl">And Divine Sisters, blooming beside them</h3>
            <Quotes label="Stories from Divine Sisters" items={sisters} />
          </>
        )}
      </div>
    </section>
  );
}

export function Bonuses() {
  return (
    <section className="section bg-butter">
      <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker">Bonuses · Included free</p>
          <h2 className="h2">Little gifts that make the blooming visible</h2>
          <p className="mt-5">
            Every journey includes these companions free, at no extra cost — because divine children (and divine mothers!)
            blossom when awareness and progress can be seen and celebrated.
          </p>
        </div>
        <ul className="divide-y divide-lake/15">
          {bonuses.map(({ title, text, icon: Icon }) => (
            <li key={title} className="flex gap-5 py-7 first:pt-0 last:pb-0">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sun"><Icon aria-hidden size={28} /></span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Fit() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading
          kicker="Before you wonder…"
          lede={<p>There is an easier way: about ten happy minutes a day, self-paced, with everything done for you — one small petal, one moment of awareness, one proud little win at a time.</p>}
        >
          {/* Laila draws “ poorly, so quote marks use the body font */}
          You do not need to be a <span className="font-sans">“</span>perfect<span className="font-sans">”</span> parent.{" "}
          You just need one petal at a time.
        </Heading>

        <div className="mb-14 grid gap-6 rounded-[2rem] bg-water p-7 sm:p-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-2xl">Where many families are today</h3>
            <p className="mt-3">Routines feel hard. Meals, technology and feelings feel out of balance. You long for words that reach your divine child’s heart.</p>
          </div>
          <p className="lg:border-l lg:border-lake/20 lg:pl-14">
            Through the Rainbow Lotus Quest, your divine child brings awareness to body, plate, feelings, space, technology,
            sleep, routines, learning, money and inner light — and you receive a language of blessing to guide with love.
            Connection blossoms. Awareness becomes the entry point to blossom further.
          </p>
        </div>

        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 text-2xl">Not required</h3>
            <ul className="grid gap-3">
              {notRequired.map(([struck, rest]) => (
                <li key={struck} className="flex gap-3">
                  <X aria-hidden size={22} strokeWidth={2.5} className="mt-1 shrink-0 text-lake-soft" />
                  <span><s className="font-semibold">{struck}</s>{rest}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-2xl">The easier way</h3>
            <CheckList items={easierWay} />
          </div>
          <div className="rounded-[2rem] bg-blush p-7 sm:p-10">
            <h3 className="mb-5 text-2xl">This is for you if…</h3>
            <CheckList items={forYouIf} />
          </div>
          <div className="rounded-[2rem] bg-lake p-7 text-white sm:p-10">
            <h3 className="mb-5 text-2xl">Want more personal support?</h3>
            <div className="grid gap-4">
              <p>This journey is self-paced — begin your 11 days today, one petal at a time.</p>
              <p>If you would love live guidance and a plan made only for your divine family, you can receive that through Rajalaxmi’s premium 1:1 coaching — for a few families at a time.</p>
              <p className="font-semibold text-sun">Small daily steps, with love, bring lasting change.</p>
            </div>
            <a href="#coaching" className="btn mt-6 border-2 border-white hover:bg-white hover:text-lake">See 1:1 coaching</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SisterWelcome({ shop }: { shop: Shop }) {
  if (!shop.sisters.onSale) return null;
  return (
    <section id="divine-sisters" className="section bg-blush">
      <div className="wrap max-w-4xl text-center">
        <p className="kicker">For you, Divine Sister</p>
        <h2 className="h2">Welcome, Divine Sister. Eleven days. Twelve petals. One joyful step each day.</h2>
        <div className="mt-6 grid gap-4 text-left sm:text-center">
          <p className="text-xl leading-relaxed">
            Tiny, tiny steps with joy. Our body is the temple of our soul — and now that we care for ourselves, we can be
            stronger for those around us. Divine Sister, reconnect with Mother Nature: feel the earth beneath you, breathe the
            air, honour the water, awaken your inner fire, rest in spaciousness.
          </p>
          <p>
            You are the strong tree who waters herself first, then gives shade to all she loves. Clouds may cover you
            sometimes — your radiating sun is still within. We are all divine beings connected by love, abundant in all areas
            of our divine life. Awaken the divine woman within: calm within, joyful routines, loving relationships, financial
            abundance and inner light.
          </p>
        </div>
        <p className="mt-7 font-display text-2xl leading-snug font-semibold text-lotus sm:text-3xl">Root like a tree. Radiate like the sun. Bloom like a lotus.</p>
        <BuyLink href={shop.sisters.href} className="btn btn-primary mt-8 w-full sm:w-auto">{cta.sisters(shop)}</BuyLink>
        <p className="mt-4 text-base">
          Special price {rupees(shop.sisters.price)}{shop.sisters.regularPrice && <> · Full value {rupees(shop.sisters.regularPrice)}</>} · Self-paced · Your one-page Divine Life Vision &amp; signed Divine Promise
        </p>
      </div>
    </section>
  );
}

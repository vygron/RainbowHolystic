import Image from "next/image";
import Link from "next/link";
import plateArt from "@/assets/art-global-plate.webp";
import lotus from "@/assets/workbook-lotus-bloom.jpg";
import { BookCover } from "@/components/products/book-cover";
import { BuyLink } from "@/components/products/buy-link";
import { PetalExplorer } from "./petal-explorer";
import { ages, days, moments, petalColors, steps } from "@/lib/content";
import type { Shop } from "@/lib/products";
import { cta, Heading } from "./parts";

export function HowItWorks() {
  return (
    <section className="section bg-butter">
      <div className="wrap">
        <Heading
          kicker="How simple it is"
          lede={<p>Everything is done for you — lessons, workbook pages, quest cards and day cards are ready. You simply press play, open the page, and enjoy a moment of divine life awareness together.</p>}
        >
          Three small steps. About ten happy minutes a day.
        </Heading>
        <ol className="grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden className="grid size-14 place-items-center rounded-[1.75rem_.4rem_1.75rem_.4rem] bg-lotus text-2xl font-bold text-white">{i + 1}</span>
              <h3 className="mt-5 text-2xl">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 rounded-[2rem] bg-white p-6 sm:p-10">
          <h3 className="text-2xl">Eleven days, one joyful step each day</h3>
          <p className="mt-1">Self-paced recorded lessons — begin your 11 days today, from anywhere in the world.</p>
          <ol className="mt-8 grid gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-6">
            {days.map(({ title, icon: Icon }, i) => (
              <li key={title} className="flex items-center gap-4 sm:block">
                <span className="grid size-12 shrink-0 place-items-center rounded-full text-white" style={{ background: petalColors[i] }}><Icon aria-hidden size={24} /></span>
                <span className="block leading-snug sm:mt-3">
                  <span className="block text-base text-lake-soft">Day {i + 1}</span>
                  <strong>{title}</strong>
                </span>
              </li>
            ))}
          </ol>
          <details className="mt-8 border-t border-line pt-3">
            <summary className="py-2 font-semibold text-lotus">How 11 days cover 12 petals</summary>
            <p className="max-w-[75ch] pt-1">
              Day 1, Celebrate You, opens the golden heart of the lotus — your first awakening to the divine life within.
              Physical Wellbeing and Healthy Nutrition share Day 3, and Restorative Sleep is woven into Divine Routines on
              Day 7 — so all 12 petals bloom across the 11 days, with the same petal names for children and Divine Sisters.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Moments() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Image src={plateArt} alt="Children from cultures around the world with folded hands in gratitude before colourful rainbow plates" sizes="(max-width: 1024px) 92vw, 560px" className="petal-flip aspect-[4/3] w-full object-cover" />
        <div>
          <p className="kicker">Fits into real life</p>
          <h2 className="h2">Six little moments you already have</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {moments.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex gap-4">
                <Icon aria-hidden size={28} className="mt-1 shrink-0 text-lotus" />
                <div>
                  <h3 className="font-sans text-lg font-bold">{title}</h3>
                  <p className="leading-snug">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Ages({ shop }: { shop: Shop }) {
  return (
    <section className="section bg-blush">
      <div className="wrap">
        <Heading
          kicker="Why these life skills, why now"
          lede={<p>Life skills that grow with your child. Revisit the workbook as your child grows. Your language of blessing stays for years.</p>}
        >
          The early years plant the garden. These petals tend it for life.
        </Heading>
        <div className="grid gap-8 md:grid-cols-3">
          {ages.map((a) => (
            <article key={a.age} className="border-t-4 border-lotus pt-5">
              <p className="text-2xl font-bold text-lotus">{a.age}</p>
              <h3 className="mt-1 text-2xl">{a.title}</h3>
              <p className="mt-2">{a.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-xl">
          And for you, Divine Sister — whatever your season, your own 11 days across the same twelve petals, awakening to the divine life within you.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <BuyLink href={shop.quest.href} className="btn btn-primary">{cta.quest(shop)}</BuyLink>
          <Link href="#pricing" className="btn btn-outline">Compare the journeys</Link>
        </div>
      </div>
    </section>
  );
}

export function Books() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading
          kicker="Done for you, with love"
          lede={<p>No planning, no printing puzzles, no wondering what to do today. The books, cards and lessons carry you petal by petal, into awareness of the divine life in every part of your day.</p>}
        >
          Your vision books, ready to open
        </Heading>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <article className="grid items-center gap-7 sm:grid-cols-[230px_1fr]">
            <BookCover book="children" className="mx-auto w-full max-w-[230px]" />
            <div>
              <h3 className="text-2xl">My Rainbow Lotus Quest</h3>
              <p className="mt-3">
                The Divine Children workbook: Lolo the Lotus grows with your divine child as they awaken to the divine life
                within — through mission cards, Team Quests, Light Points (Seed, Sprout, Bud, Bloom, Rainbow Lotus) and
                Little Explorer (5–7) / Big Explorer (8–12) paths on every day.
              </p>
            </div>
          </article>
          <article className="grid items-center gap-7 sm:grid-cols-[230px_1fr]">
            <BookCover book="sisters" className="mx-auto w-full max-w-[230px]" />
            <div>
              <h3 className="text-2xl">Divine Life Vision &amp; Joyful Abundance</h3>
              <p className="mt-3">
                Your workbook, Divine Sister: eleven days, one page, one petal, one joyful step at a time — awakening
                awareness of the divine life within you, and ending with your one-page Divine Life Vision and signed Divine
                Promise.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Petals({ shop }: { shop: Shop }) {
  return (
    <section id="petals" className="section bg-water">
      <div className="wrap">
        <div className="mb-14 grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <p className="kicker">Inside the journeys</p>
            <h2 className="h2">Divine Life Vision &amp; Joyful Abundance</h2>
            <p className="mt-3 font-display text-2xl font-semibold text-lotus">Live life to the fullest with joy and bliss</p>
            <p className="mt-5 text-xl leading-relaxed">
              Twelve petals across eleven days. One blooming divine family, awake to the divine life within. Each petal is a
              way of noticing that divine life — in the body, in food, in feelings, at home, in relationships and in the soul.
            </p>
            <p className="mt-4">
              Both journeys grow the same lotus, in language made for each heart — rooted in Panchakosha wisdom and Mother
              Nature’s elements, earth, water, fire, air and space, blooming under the rainbow like a lotus opening to the
              sun. Tap any petal below to see what your divine child — or you — will nurture.
            </p>
          </div>
          <figure>
            <Image src={lotus} alt="The 12-petal Rainbow Lotus from Rajalaxmi’s vision workbook, with a golden heart at its centre" sizes="(max-width: 1024px) 92vw, 460px" className="petal w-full" />
            <figcaption className="mt-3 text-center text-base text-lake-soft">The lotus page from the vision workbook</figcaption>
          </figure>
        </div>
        <PetalExplorer />
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <BuyLink href={shop.quest.href} className="btn btn-primary">{cta.quest(shop)}</BuyLink>
          <Link href="#pricing" className="btn btn-outline">See what is included</Link>
        </div>
      </div>
    </section>
  );
}

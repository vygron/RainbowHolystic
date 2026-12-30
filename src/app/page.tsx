import { ArrowDown, Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import bridge from "@/assets/art-global-bridge.webp";
import childrenArt from "@/assets/art-global-children.webp";
import plateArt from "@/assets/art-global-plate.webp";
import sistersArt from "@/assets/art-global-sisters.webp";
import rajalaxmi from "@/assets/rajalaxmi.jpg";
import { BookCover } from "@/components/book-cover";
import { AddToCart } from "@/components/add-to-cart";
import { CoachingDialog } from "@/components/coaching-dialog";
import { PetalExplorer } from "@/components/petal-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyBar } from "@/components/sticky-bar";
import {
  ages, beforeAfter, bonuses, credentials, days, easierWay, forYouIf, heroQuotes,
  moments, notRequired, petalColors, plans, shopIds, stats, steps, videoStories, waitIf,
  type ProductId,
} from "@/lib/content";
import { catalog, youtubePlayer } from "@/lib/catalog";
import { faqs } from "@/lib/faqs";
import { days as journeyDays, journeyShop, perDay } from "@/lib/journeys";
import { rupees } from "@/lib/shop";

const storyArt = { children: childrenArt, sisters: sistersArt, bridge };

function Heading({ kicker, children, lede }: { kicker?: string; children: React.ReactNode; lede?: React.ReactNode }) {
  return (
    <div className="mb-10 sm:mb-14">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="h2">{children}</h2>
      {lede && <p className="mt-5 max-w-2xl text-xl leading-relaxed">{lede}</p>}
    </div>
  );
}

/** "Add to cart" for one journey, with its price when `priced`. Not shown while the journey is hidden in the admin. */
async function Buy({ journey, className, priced, children }: { journey: ProductId; className: string; priced?: boolean; children: React.ReactNode }) {
  const product = (await journeyShop())[journey];
  return product && <AddToCart id={shopIds[journey]} className={className}>{children}{priced && rupees(product.price)}</AddToCart>;
}

function Previews({ name, youtubeUrl, instagramUrl, className = "" }: { name: string; youtubeUrl: string; instagramUrl: string; className?: string }) {
  const links = [["YouTube", youtubeUrl], ["Instagram", instagramUrl]].filter(([, url]) => url);
  return links.length > 0 && (
    <p className={`flex flex-wrap gap-x-5 text-base font-semibold ${className}`}>
      {links.map(([place, url]) => (
        <a key={place} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Preview on ${place}: ${name}`} className="py-1 underline">Preview on {place}</a>
      ))}
    </p>
  );
}

/** A video from the admin: YouTube plays here, anything else opens where it is. */
function Video({ link, title, className = "" }: { link: string; title: string; className?: string }) {
  const player = youtubePlayer(link);
  return player
    ? <iframe src={player} title={title} loading="lazy" allowFullScreen className={`w-full rounded-3xl bg-black ${className || "aspect-video"}`} />
    : <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-sun">Watch the video</a>;
}

function CheckList({ items, tone = "text-lotus" }: { items: string[]; tone?: string }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden size={22} strokeWidth={2.5} className={`mt-1 shrink-0 ${tone}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="wrap relative z-10 pt-12 text-center sm:pt-16">
        <p className="kicker">Divine Life Vision · 11-Day Journeys</p>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.1rem,5vw,3.6rem)]">
          Imagine a calmer home, a joyful child — and <span className="text-lotus">ten happy minutes a day</span> that change everything.
        </h1>
        <p className="mx-auto mt-6 max-w-3xl leading-relaxed sm:text-xl sm:leading-relaxed">
          <strong>In 11 days, about 10 happy minutes a day,</strong> your child can build calmer routines, kinder
          words, grateful eating and proud little wins — petal by petal. And you, Divine Sister, can rediscover peace,
          joyful routines and clear purpose in your own 11 days. Self-paced, from anywhere in the world: take one
          journey, or bloom together with the bundle.
        </p>
        <div id="hero-actions" className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="#pricing" className="btn btn-primary">See the journeys &amp; prices</Link>
          <Buy journey="bundle" priced className="btn-outline bg-white">Get both journeys — </Buy>
        </div>
      </div>
      <Image
        src={bridge}
        alt="Divine Sisters and Divine Children from cultures around the world meeting in the middle of a golden bridge, holding hands over a lotus pond beneath a rainbow"
        preload
        fetchPriority="high"
        sizes="(max-width: 640px) 175vw, 100vw"
        className="hero-art -mt-10 h-[300px] w-full object-cover object-[50%_60%] sm:-mt-20 sm:h-auto sm:max-h-[720px]"
      />
      <div className="bg-lake text-white">
        <ul className="wrap grid gap-x-8 gap-y-2 py-6 text-center font-semibold sm:grid-cols-3">
          <li>Children ages 3+</li>
          <li>12 petals of holistic wellbeing</li>
          <li>About 10 happy minutes a day</li>
        </ul>
      </div>
    </section>
  );
}

async function Proof() {
  const { bundle, saving, singleLine, bundleLine } = await journeyShop();
  return (
    <section className="section">
      <div className="wrap">
        <p className="max-w-2xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
          300+ divine families empowered worldwide — and little wins like this:
        </p>
        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {heroQuotes.map((q, i) => (
            <figure key={i} className="border-l-4 pl-6" style={{ borderColor: petalColors[i * 3] }}>
              <blockquote className="text-xl leading-relaxed">“{q.quote}”</blockquote>
              <figcaption className="mt-2 text-base font-semibold text-lake-soft">{q.by}</figcaption>
            </figure>
          ))}
        </div>
        {bundle && <p className="mt-12 text-xl font-semibold">Both journeys together {rupees(bundle.price)}{saving > 0 && ` · save ${rupees(saving)} vs. separately`}</p>}
        <p className="mt-2 text-base text-lake-soft">
          {[singleLine, bundleLine, "Self-paced", "Begin any day"].filter(Boolean).join(" · ")}
        </p>
      </div>
    </section>
  );
}

async function Journeys() {
  const shop = await journeyShop();
  const { bundle, apart, saving } = shop;
  const journeys = [
    {
      id: "quest" as const, art: childrenArt, shape: "petal", audience: "For Divine Children · Ages 3+", cta: "Join the Quest",
      alt: "Joyful children from cultures around the world drawing rainbows and lotus flowers beneath a glowing golden lotus",
      text: "An 11-day Divine Children Life Vision Journey. Twelve life skills — happy body, rainbow plate, feelings, screens, sleep, kindness, money and inner light — through video lessons, a colourful workbook, daily quest cards, badges and Light Points.",
    },
    {
      id: "sisters" as const, art: sistersArt, shape: "petal-flip", audience: "For Divine Sisters · Women", cta: "Begin my journey",
      alt: "Divine Sisters from cultures around the world laughing together beside a lotus pond",
      text: "Your own 11 days across the twelve petals — celebrate you, spiritual wellbeing, joyful home, divine routines, loving relationships, financial abundance — ending with your one-page Divine Life Vision and signed Divine Promise.",
    },
  ].flatMap((j) => { const product = shop[j.id]; return product ? [{ ...j, product }] : []; });
  return (
    <section id="journeys" className="section bg-water">
      <div className="wrap">
        <Heading
          kicker="Choose your path"
          lede="Each journey stands beautifully on its own. Together, mother and child grow the same 12 petals — and the whole home begins to change."
        >
          One for your child. One for you. <br className="hidden sm:block" />
          Or both, blooming side by side.
        </Heading>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {journeys.map((j) => (
            <article key={j.id} className="flex flex-col">
              <Image src={j.art} alt={j.alt} sizes="(max-width: 768px) 92vw, 560px" className={`${j.shape} aspect-[5/4] w-full object-cover object-[50%_58%]`} />
              <p className="mt-6 font-semibold text-lotus">{j.audience}</p>
              <h3 className="mt-1 text-3xl">{j.product.name}</h3>
              <p className="mt-3">{j.text}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                <p className="leading-tight">
                  <span className="text-base">Special price: </span>
                  <strong className="text-3xl">{rupees(j.product.price)}</strong>
                  {j.product.regularPrice && <span className="block text-base text-lake-soft">Full value: <s>{rupees(j.product.regularPrice)}</s></span>}
                </p>
                <Buy journey={j.id} className="btn-primary">{j.cta}</Buy>
              </div>
            </article>
          ))}
        </div>

        {bundle && <article className="mt-16 grid items-center gap-10 rounded-[2rem] bg-butter p-7 sm:p-12 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <BookCover book="children" className="-rotate-2" />
            <BookCover book="sisters" className="translate-y-4 rotate-2" />
          </div>
          <div>
            <p className="font-semibold text-lotus">Best value · For the whole family</p>
            <h3 className="mt-1 text-3xl sm:text-4xl">{bundle.name}</h3>
            <p className="mt-3">
              Both 11-day journeys together. As your child uncovers each petal, you live it too — the same language of
              calm, gratitude and joy, spoken by the whole family at the same table.
            </p>
            <p className="mt-5 leading-tight">
              <span className="text-base">Bundle price: </span><strong className="text-4xl">{rupees(bundle.price)}</strong> for both journeys
            </p>
            {saving > 0 && <p className="mt-1 text-base"><s>{rupees(apart)} separately</s> · <strong>Save {rupees(saving)}</strong></p>}
            <Buy journey="bundle" priced className="btn-primary mt-6 w-full sm:w-auto">Bloom together — </Buy>
          </div>
        </article>}
      </div>
    </section>
  );
}

function Rajalaxmi() {
  return (
    <section className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
        <figure className="mx-auto w-full max-w-[320px] lg:mx-0">
          <Image src={rajalaxmi} alt="Rajalaxmi Chandran, smiling" sizes="320px" className="petal w-full border border-line" />
          <figcaption className="mt-4 text-center lg:text-left">
            <strong className="block font-display text-xl">With Raji</strong>
            Women &amp; Children Divine Life Coach · mother of two daughters
          </figcaption>
        </figure>
        <div>
          <p className="kicker">Namaste, Divine Sister</p>
          <h2 className="h2">I’m Rajalaxmi Chandran — and this journey began in my own home.</h2>
          <div className="mt-6 grid max-w-[68ch] gap-4">
            <p>
              I’m a Women &amp; Children Divine Life Coach, founder of Rainbow Holystic Foundation, and a mother of two
              daughters. Like you, I wanted my children to grow up calm, joyful and purposeful — rooted in spiritual
              wisdom, not just marks and screens.
            </p>
            <p>
              So I wove everything I teach into one gentle framework: the <strong>12-Petal Rainbow Lotus of Holistic
              Wellbeing</strong>, aligned with the Panchakosha — body, energy, mind, intellect and soul. Conscious
              eating, good use of technology, emotional wellbeing, joyful routines, financial wisdom, loving
              relationships and spiritual growth, one petal at a time.
            </p>
            <p>
              Today, 300+ divine families worldwide have bloomed with these petals. Imagine your child proudly showing
              you their Lotus Star Chart… and you, closing your journal at night, peaceful and clear about the life you
              are creating.
            </p>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {credentials.map((c) => (
              <li key={c} className="rounded-full bg-water px-4 py-1.5 text-base font-semibold">{c}</li>
            ))}
          </ul>
          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="leading-snug">{s.label}</dt>
                <dd className="text-5xl font-bold leading-tight text-lotus">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

async function VideoStories() {
  const videos = (await catalog()).testimonials.filter((t) => t.videoUrl);
  return (
    <section className="section bg-lake text-white">
      <div className="wrap">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 font-semibold text-sun">See the vision journey come alive</p>
          <h2 className="h2">Hear it from our Divine families</h2>
          <p className="mt-5 text-xl leading-relaxed">
            Real video testimonials from real homes — a Divine Children family, a Divine Sister, and a family sharing
            their Day 11 vision. Captions stay anonymous: role, child’s age and programme only, no names.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {videos.map((v) => (
            <article key={v.id}>
              <Video link={v.videoUrl} title={`Video testimonial${v.author && `: ${v.author}`}`} className={v.videoUrl.includes("/shorts/") ? "aspect-[9/16]" : ""} />
              {v.text && <blockquote className="mt-5">“{v.text}”</blockquote>}
              <p className="mt-3 text-base text-white/80">{[v.author, v.context].filter(Boolean).join(" · ")}</p>
            </article>
          ))}
          {videos.length === 0 && videoStories.map((v) => (
            <article key={v.title}>
              <Image src={storyArt[v.image]} alt="" sizes="(max-width: 768px) 92vw, 370px" className="petal aspect-[4/3] w-full object-cover object-[50%_60%]" />
              <p className="mt-5 font-semibold text-sun">Video testimonial · {v.label}</p>
              <h3 className="mt-1 text-2xl">{v.title}</h3>
              <blockquote className="mt-3">“{v.quote}”</blockquote>
              <p className="mt-3 text-base text-white/80">{v.by}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Buy journey="quest" className="btn-sun">Join the Rainbow Lotus Quest</Buy>
          <Buy journey="sisters" className="border-2 border-white hover:bg-white hover:text-lake">Begin my Divine Sisters journey</Buy>
        </div>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading
          kicker="Before you wonder…"
          lede="There is an easier way: about ten happy minutes a day, self-paced, with everything done for you — one small petal, one proud little win at a time."
        >
          {/* Laila draws “ poorly, so quote marks use the body font */}
          You do not need to be a <span className="font-sans">“</span>perfect<span className="font-sans">”</span> parent.{" "}
          <br className="hidden sm:block" />
          You just need one petal at a time.
        </Heading>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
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
            <p className="mt-5 text-xl font-semibold text-lotus">— none of these are required</p>
          </div>
          <div className="rounded-[2rem] bg-water p-7 sm:p-10">
            <h3 className="mb-5 text-2xl">The easier way</h3>
            <CheckList items={easierWay} />
          </div>
          <div className="rounded-[2rem] bg-blush p-7 sm:p-10 lg:order-4">
            <h3 className="mb-5 text-2xl">This is for you if…</h3>
            <CheckList items={forYouIf} />
          </div>
          <div className="lg:order-3 lg:py-10">
            <h3 className="mb-5 text-2xl">Please wait if…</h3>
            <ul className="grid gap-3">
              {waitIf.map((item) => (
                <li key={item} className="flex gap-3">
                  <X aria-hidden size={22} strokeWidth={2.5} className="mt-1 shrink-0 text-lake-soft" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-lake-soft">Personal support lives in Rajalaxmi’s 1:1 coaching, for a few families at a time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section bg-butter">
      <div className="wrap">
        <Heading
          kicker="How simple it is"
          lede="Everything is done for you — lessons, workbook pages, quest cards and day cards are ready. You simply press play, open the page, and enjoy the moment together."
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
          <p className="mt-1">Self-paced recorded lessons — begin any day, from anywhere in the world.</p>
          <ol className="mt-8 grid gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-6">
            {days.map(({ title, icon: Icon }, i) => (
              <li key={title} className="flex items-center gap-4 sm:block">
                <span className="grid size-12 shrink-0 place-items-center rounded-full text-white" style={{ background: petalColors[i] }}>
                  <Icon aria-hidden size={24} />
                </span>
                <span className="block leading-snug sm:mt-3">
                  <span className="block text-base text-lake-soft">Day {i + 1}</span>
                  <strong>{title}</strong>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Moments() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Image
          src={plateArt}
          alt="Children from cultures around the world with folded hands in gratitude before colourful rainbow plates"
          sizes="(max-width: 1024px) 92vw, 560px"
          className="petal-flip aspect-[4/3] w-full object-cover"
        />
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

function LifeSkills() {
  return (
    <section className="section bg-blush">
      <div className="wrap">
        <Heading
          kicker="Why these life skills, why now"
          lede="Habits of food, sleep, screens, feelings, kindness and money begin forming in childhood — and a mother’s own routines quietly shape the whole home. Eleven days will not finish the garden, but they plant every seed in the right place, with joy instead of pressure."
        >
          The early years plant the garden. <br className="hidden sm:block" />
          These petals tend it for life.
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
        <p className="mt-12 max-w-2xl text-xl">
          And for you, Divine Sister — whatever your season, your own 11 days across the same twelve petals.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Buy journey="bundle" priced className="btn-primary">Yes — bloom together, </Buy>
          <Link href="#pricing" className="btn btn-outline">Compare the journeys</Link>
        </div>
      </div>
    </section>
  );
}

function Books() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading
          kicker="Done for you, with love"
          lede="No planning, no printing puzzles, no wondering what to do today. The books, cards and lessons carry you petal by petal."
        >
          Your vision books, ready to open
        </Heading>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <article className="grid items-center gap-7 sm:grid-cols-[230px_1fr]">
            <BookCover book="children" className="mx-auto w-full max-w-[230px]" />
            <div>
              <h3 className="text-2xl">My Rainbow Lotus Quest</h3>
              <p className="mt-3">
                The Divine Children workbook: Lolo the Lotus grows with your child through mission cards, Team Quests,
                Light Points — Seed, Sprout, Bud, Bloom, Rainbow Lotus — and Little Explorer (5–7) / Big Explorer
                (8–12) paths on every day.
              </p>
            </div>
          </article>
          <article className="grid items-center gap-7 sm:grid-cols-[230px_1fr]">
            <BookCover book="sisters" className="mx-auto w-full max-w-[230px]" />
            <div>
              <h3 className="text-2xl">Divine Life Vision &amp; Joyful Abundance</h3>
              <p className="mt-3">
                Your workbook, Divine Sister: eleven days, one page, one petal, one joyful step at a time — ending with
                your one-page Divine Life Vision and signed Divine Promise.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Petals() {
  return (
    <section id="petals" className="section bg-water">
      <div className="wrap">
        <Heading
          kicker="Inside the journeys"
          lede={
            <>
              <strong className="mb-3 block font-display text-2xl font-semibold text-lotus">Live life to the fullest with joy and bliss</strong>
              Twelve petals. Eleven days. One blooming family. Tap any petal below to see what your child — or you — will
              nurture. Both journeys grow the same lotus, in language made for each heart.
            </>
          }
        >
          Divine Life Vision &amp; Joyful Abundance
        </Heading>
        <PetalExplorer />
      </div>
    </section>
  );
}

async function Stories() {
  const stories = (await catalog()).testimonials.filter((t) => !t.videoUrl);
  return (
    <section id="stories" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-3">
          {beforeAfter.map((s) => (
            <article key={s.by} className="flex flex-col">
              <p className="rounded-3xl bg-water p-6"><strong>Before:</strong> {s.before}</p>
              <ArrowDown aria-hidden className="mx-auto my-2 text-lotus" />
              <p className="grow rounded-3xl bg-butter p-6"><strong>After:</strong> {s.after}</p>
              <p className="mt-3 px-6 text-base font-semibold text-lake-soft">{s.by}</p>
            </article>
          ))}
        </div>

        <div className="mt-24">
          <Heading
            kicker="From our Divine families"
            lede="Shared with love by mothers and Divine Sisters, kept anonymous to protect their families’ privacy."
          >
            Real hearts. Real homes. Real blooming.
          </Heading>
          <div className="gap-8 md:columns-2 lg:columns-3">
            {stories.map((s) => (
              <figure key={s.id} className="mb-8 break-inside-avoid rounded-3xl border border-line p-7">
                {s.image && <Image src={s.image} alt={s.author ? "" : s.text} width={480} height={600} unoptimized className="mb-5 h-auto w-full rounded-2xl" />}
                {s.text && (s.author || !s.image) && <blockquote className={`whitespace-pre-line ${s.text.length < 90 ? "text-2xl font-semibold leading-snug" : ""}`}>“{s.text}”</blockquote>}
                <figcaption className="mt-4 text-base leading-snug">
                  <strong className="block text-lotus">{s.author}</strong>{s.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

async function Pricing() {
  const shop = await journeyShop();
  const { quest, sisters, bundle, apart, saving, extras, others } = shop;
  const one = quest && sisters && quest.price !== sisters.price ? undefined : quest ?? sisters;
  return (
    <section id="pricing" className="section bg-water">
      <div className="wrap">
        <Heading
          kicker="Special prices · Now open"
          lede={
            <>
              One special price, yours to keep and revisit. No subscriptions, no rushing — begin the day you join, at your
              family’s own pace.
              {one && <> That is <strong>about {perDay(one.price)} a day</strong> for one journey ({rupees(one.price)} ÷ {journeyDays} days).</>}
              {bundle && <> With the bundle it is <strong>about {perDay(bundle.price)} a day for mother and child together</strong>.</>}
            </>
          }
        >
          Choose your journey, Divine Sister
        </Heading>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const best = p.id === "bundle", product = shop[p.id];
            if (!product) return null;
            const was = best && saving ? `${rupees(apart)} separately` : product.regularPrice && product.regularPrice > product.price ? `Full value: ${rupees(product.regularPrice)}` : "";
            return (
              <article
                key={p.id}
                className={`flex flex-col rounded-[2rem] p-7 sm:p-8 ${best ? "order-first bg-lake text-white lg:order-none lg:-my-4 lg:py-12" : "bg-white"}`}
              >
                {best && <p className="mb-4 self-start rounded-full bg-sun px-4 py-1 text-base font-bold text-lake">Best value{saving > 0 && ` · Save ${rupees(saving)}`}</p>}
                <p className={`text-base font-semibold ${best ? "text-sun" : "text-lotus"}`}>{p.audience}</p>
                <h3 className="mt-1 text-[1.7rem]">{product.name}</h3>
                <p className="mt-3 whitespace-pre-line">{product.description}</p>
                <Previews {...product} className="mt-2" />
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
                  <strong className="text-5xl leading-none">{rupees(product.price)}</strong>
                  {was && <s className="text-base">{was}</s>}
                </p>
                <p className="mt-3 text-base">{best ? "Bundle" : "Special"} price: {rupees(product.price)}{best && " for both journeys"} · one-time · self-paced</p>
                <p className="font-semibold">About {perDay(product.price)} a day{best ? " — for both of you together" : ` for ${journeyDays} days`}</p>
                <AddToCart id={product.id} className={`my-6 ${best ? "btn-sun" : "btn-primary"}`}>{p.cta} — {rupees(product.price)}</AddToCart>
                <CheckList items={p.included} tone={best ? "text-sun" : "text-lotus"} />
              </article>
            );
          })}
        </div>

        <p className="mt-12 max-w-3xl text-base">
          Prefer to talk first? DM{" "}
          <strong>@rainbowholysticfoundation</strong> on Instagram. Digital journeys are final sale; if you ever have an
          access problem, we will fix it for you.
        </p>

        {extras.length + others.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {extras.map((p) => (
              <article key={p.id} className="rounded-3xl bg-white p-7 sm:p-8">
                <p className="font-semibold text-lotus">Add at checkout</p>
                <h3 className="mt-1 text-2xl">{p.name}</h3>
                <p className="mt-3 whitespace-pre-line">{p.description}</p>
                <Previews {...p} className="mt-2" />
                <p className="mt-4"><strong className="text-xl">{rupees(p.offerPrice ?? p.price)} on the checkout page</strong> {(p.regularPrice ?? p.price) > (p.offerPrice ?? p.price) && <s>{rupees(p.regularPrice ?? p.price)}</s>}</p>
              </article>
            ))}
            {others.map((p) => (
              <article key={p.id} className="flex flex-col items-start rounded-3xl bg-white p-7 sm:p-8">
                {p.image && <Image src={p.image} alt="" width={480} height={600} unoptimized className="mb-5 h-56 w-auto rounded-2xl" />}
                <p className="font-semibold text-lotus">{p.format}</p>
                <h3 className="mt-1 text-2xl">{p.name}</h3>
                <p className="mt-3 whitespace-pre-line">{p.description}</p>
                <Previews {...p} className="mt-2" />
                <p className="mt-4 mb-5"><strong className="text-3xl">{rupees(p.price)}</strong> {p.regularPrice && <s>{rupees(p.regularPrice)}</s>}</p>
                <AddToCart id={p.id} label={`Add to cart: ${p.name}`} className="btn-primary mt-auto">Add to cart</AddToCart>
              </article>
            ))}
          </div>
        )}

        <article className="mt-6 grid gap-10 rounded-[2rem] bg-lake p-7 text-white sm:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 font-semibold text-sun">Want Rajalaxmi beside you personally?</p>
            <h3 className="text-3xl">Personal coaching, for a few families at a time</h3>
            <p className="mt-4">
              The journeys are self-paced with community support. For personalised guidance in your own home’s rhythms,
              Rajalaxmi opens a small number of 1:1 places — when they are full, they are full.
            </p>
          </div>
          <div>
            <dl className="mb-7 divide-y divide-white/25">
              <div className="pb-5">
                <dt className="text-xl font-bold">Divine Children 1:1 Coaching — ₹9,999</dt>
                <dd>2 months · one 60-minute session each month · only 4 families per cycle</dd>
              </div>
              <div className="pt-5">
                <dt className="text-xl font-bold">Divine Sisters 6-Month Coaching — ₹75,000</dt>
                <dd>Monthly 1:1 sessions, weekly WhatsApp support &amp; action plans · limited to 3 women</dd>
              </div>
            </dl>
            <CoachingDialog />
          </div>
        </article>
      </div>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker">Bonuses · Included free</p>
          <h2 className="h2">Little gifts that make the blooming visible</h2>
          <p className="mt-5">
            Every journey includes these companions free, at no extra cost — because children (and mothers!) blossom when
            progress can be seen and celebrated.
          </p>
        </div>
        <ul className="divide-y divide-line">
          {bonuses.map(({ title, text, icon: Icon }) => (
            <li key={title} className="flex gap-5 py-7 first:pt-0 last:pb-0">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-butter"><Icon aria-hidden size={28} /></span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-1">{text}</p>
                <p className="mt-2 text-base font-bold text-lotus">Included free</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

async function Faq() {
  const questions = faqs(await journeyShop());
  return (
    <section id="faq" className="section bg-blush">
      <div className="wrap max-w-4xl">
        <Heading kicker="Questions from Divine Sisters">Everything your heart is asking</Heading>
        <div className="divide-y divide-lake/20 border-y border-lake/20">
          {questions.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-xl font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="shrink-0 text-3xl leading-none text-lotus transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[68ch] pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

async function Closing() {
  const { singleLine, bundleLine } = await journeyShop();
  const { invitationVideo } = await catalog();
  return (
    <section className="section bg-lake text-white">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="mb-3 font-semibold text-sun">Your family’s lotus is ready to bloom</p>
          <h2 className="text-[clamp(2.2rem,5vw,3.6rem)]">Eleven days from now, your home could feel different.</h2>
          <p className="mt-5 text-xl leading-relaxed">
            A child who uncovers each petal with shining eyes. A mother who ends her day peaceful and clear. It begins
            with one small, loving yes — whenever your family is ready. Begin any day; the petals will wait for you.
          </p>
        </div>
        <div className={`mt-14 grid items-center gap-8 ${youtubePlayer(invitationVideo) ? "md:grid-cols-2" : "md:grid-cols-[260px_1fr]"} md:gap-12`}>
          {invitationVideo ? (
            <Video link={invitationVideo} title="A short invitation from Rajalaxmi" />
          ) : (
            <Image src={rajalaxmi} alt="Rajalaxmi Chandran, smiling" sizes="260px" className="petal w-full max-w-[260px]" />
          )}
          <div>
            <h3 className="text-2xl">A short invitation from Rajalaxmi</h3>
            <p className="mt-3 max-w-2xl text-xl leading-relaxed sm:text-2xl">
              “Namaste, Divine Sister. Come, bloom with us — one petal, ten happy minutes, one joyful day at a time.”
            </p>
          </div>
        </div>
        <figure className="mt-14 max-w-3xl border-l-4 border-sun pl-6">
          <p className="mb-2 font-semibold text-sun">One last happy story</p>
          <blockquote className="text-xl leading-relaxed">
            “We as a family created so much joy… this month’s journey has been so valuable in helping both me and my kids
            reflect on our vision. Grateful for every minute.”
          </blockquote>
          <figcaption className="mt-3 text-base">— Divine Sister &amp; mother, family vision journey</figcaption>
        </figure>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Buy journey="bundle" priced className="btn-sun">Yes — both journeys, </Buy>
          <Link href="#pricing" className="btn border-2 border-white hover:bg-white hover:text-lake">Compare the journeys</Link>
        </div>
        <p className="mt-8 max-w-3xl text-base text-white/85">
          {[singleLine, bundleLine, "Self-paced, begin any day", "300+ divine families already blooming worldwide"].filter(Boolean).join(" · ")}
        </p>
      </div>
    </section>
  );
}

export default async function Home() {
  const { bundle, saving } = await journeyShop();
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Proof />
        <Journeys />
        <Rajalaxmi />
        <VideoStories />
        <Fit />
        <HowItWorks />
        <Moments />
        <LifeSkills />
        <Books />
        <Petals />
        <Stories />
        <Pricing />
        <Bonuses />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      {bundle && <StickyBar id={bundle.id} title={`Both journeys · ${rupees(bundle.price)}`} note={saving ? `Save ${rupees(saving)} · bundle price` : "Bundle price"} />}
    </>
  );
}

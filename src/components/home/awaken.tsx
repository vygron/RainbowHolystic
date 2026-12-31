import Image from "next/image";
import bridge from "@/assets/art-global-bridge.webp";
import sistersArt from "@/assets/art-global-sisters.webp";
import { BuyLink } from "@/components/products/buy-link";
import { awakens, blessings, dayEleven, heroQuote, petalColors } from "@/lib/content";
import { perDay, type Shop } from "@/lib/products";
import { rupees } from "@/lib/shop/links";
import { cta, Heading, SunWithin } from "./parts";

export function Hero({ shop }: { shop: Shop }) {
  return (
    <section className="relative overflow-hidden">
      <div className="wrap relative z-10 pt-11 text-center sm:pt-16">
        <p className="kicker">Nurturing divine children · Connected with Mother Nature · Ages 3+ · 11 days</p>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.3rem,6vw,4.4rem)]">
          Your divine child was <span className="text-lotus">born divine.</span> Awaken that life now.
        </h1>
        <p className="mx-auto mt-6 max-w-3xl leading-relaxed sm:text-xl sm:leading-relaxed">
          Gift your child a divine child journey. <strong>The Rainbow Lotus Quest</strong> is an 11-day awareness programme
          in about <strong>10 happy minutes a day</strong>. Your child learns to notice, choose and blossom — connected
          with Mother Nature, every step of the way.
        </p>
        <div id="hero-actions" className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <BuyLink href={shop.quest.href} className="btn btn-primary">{cta.quest(shop)}</BuyLink>
          <a href="#roots" className="btn btn-outline bg-white">Roots and bloom together — {rupees(shop.bundle.price)}</a>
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
        <ul className="wrap grid gap-x-8 gap-y-2 py-6 text-center font-semibold sm:grid-cols-2 lg:grid-cols-4">
          <li>11 days · about 10 minutes a day</li>
          <li>12 petals of holistic wellbeing</li>
          <li>Workbook, quest cards &amp; badges included</li>
          <li>Awareness, gratitude &amp; inner light</li>
        </ul>
      </div>
    </section>
  );
}

export function SunSection({ shop }: { shop: Shop }) {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <div>
          <h2 className="h2">
            Calmer routines. A colourful plate. Feelings in words. Screens used wisely. A child who knows:{" "}
            <span className="block text-lotus">I am loved, I can do this.</span>
          </h2>
          <p className="mt-6 text-xl leading-relaxed">
            Every day, you and your child spend 10 happy minutes together — talking, playing, colouring and connecting
            heart to heart. The journey guides you with simple questions and a language of blessing, so you do not need to
            think what to say.
          </p>
          <ul className="mt-7 grid gap-4">
            {["Body, plate, sleep and joyful routines.", "Feelings, relationships and spiritual wellbeing.", "Space and things, technology used creatively, joy of learning, saving with abundance, and contribution."].map((t, i) => (
              <li key={t} className="border-l-4 pl-4 font-semibold" style={{ borderColor: petalColors[i * 4] }}>{t}</li>
            ))}
          </ul>
          <p className="mt-7">Your child learns to care for their body, feelings and the world around them, with love for Mother Nature.</p>
        </div>
        <div className="rounded-[2.5rem] bg-[#bfe0ef] p-7 text-center sm:p-10">
          <SunWithin className="mx-auto w-full max-w-72" />
          <p className="mt-3 font-display text-2xl font-semibold leading-snug">
            We all have a radiating sun within us. Sometimes clouds simply cover it. Awareness is remembering: the sun is still shining.
          </p>
        </div>
      </div>

      <div className="wrap mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="text-2xl">Awareness is the entry point.</h3>
          <p className="mt-3">
            From awareness, your divine child blossoms further — noticing how their body feels, what belongs on their
            plate, what they are feeling inside, and how to use technology creatively and wisely. One colourful petal, one
            quest card, one badge at a time. That is why we have the rainbow and the lotus — Mother Nature herself
            teaching our divine children how to bloom.
          </p>
        </div>
        <figure>
          <p className="font-semibold text-lotus">300+ divine families empowered worldwide — and little wins like this:</p>
          <blockquote className="mt-3 text-2xl leading-snug font-semibold">“{heroQuote.quote}”</blockquote>
          <figcaption className="mt-3 text-base text-lake-soft">{heroQuote.by}</figcaption>
        </figure>
      </div>
      <p className="wrap mt-10 text-base text-lake-soft">
        Special price {rupees(shop.quest.price)}{shop.quest.regularPrice && <> · Full value {rupees(shop.quest.regularPrice)}</>} · Join 300+ divine families · Less than {perDay(shop.quest.price)} a day
      </p>
    </section>
  );
}

export function DayEleven({ shop }: { shop: Shop }) {
  return (
    <section className="section bg-lake text-white">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="mb-3 font-semibold text-sun">Imagine Day 11</p>
            <h2 className="h2">Imagine your divine family home on Day 11</h2>
          </div>
          <div className="grid gap-5">
            <p className="text-xl leading-relaxed">
              Morning light, and your divine child greets the sun within. Your divine child notices how their body feels.
              Their plate is colourful, and gratitude comes naturally. Feelings have words. Routines flow with joy.
              Technology is used wisely. Your divine family lives with awareness, gratitude and inner light. Their vision
              board shines as a visual reminder of their divine life vision — Dream BIG — and a proud little voice says,{" "}
              <strong className="text-sun">“Look how many petals bloomed.”</strong> Clouds may pass, but the sun within keeps
              shining — rooted like a tree, open like a lotus, colourful as a rainbow.
            </p>
            <p>
              Connected with Mother Nature — earth beneath their feet, water with gratitude, fire in their heart, air in
              every breath, space for their dreams. Awareness, practised daily, becomes a way of living. Your divine child
              brings awareness to every part of wellbeing — and from that awareness, they blossom further.
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {dayEleven.map(({ title, text, petals, icon: Icon }) => (
            <article key={title} className="rounded-3xl bg-white p-7 text-lake">
              <Icon aria-hidden size={34} className="text-lotus" />
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2">{text}</p>
              <p className="mt-4 text-base font-semibold text-lake-soft">{petals}</p>
            </article>
          ))}
        </div>
        <BuyLink href={shop.quest.href} className="btn btn-sun mt-10 w-full sm:w-auto">{cta.quest(shop)}</BuyLink>
      </div>
    </section>
  );
}

export function Awakens() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading kicker="An awareness programme for the whole child" lede={<p>More than one habit. Awareness of all their wellbeing — the entry point from which your divine child blossoms further.</p>}>
          What awakens in your divine child
        </Heading>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {awakens.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="flex gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-[1.6rem_.4rem_1.6rem_.4rem] text-white" style={{ background: petalColors[i] }}><Icon aria-hidden size={26} /></span>
              <div>
                <h3 className="font-sans text-xl font-bold">{title}</h3>
                <p className="leading-snug">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-20 rounded-[2.5rem] bg-butter p-7 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <p className="kicker">For you, the parent</p>
              <h2 className="h2">You receive a language of blessing</h2>
              <p className="mt-4 text-xl leading-relaxed">
                Gentle words to guide your divine child every day — so connection and bonding blossom between divine mother
                and divine child.
              </p>
            </div>
            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {blessings.map((b) => <li key={b} className="rounded-[1.75rem_1.75rem_1.75rem_.3rem] bg-white px-5 py-4 text-xl leading-snug font-semibold">“{b}”</li>)}
            </ul>
          </div>
          <p className="mt-10 max-w-4xl">
            Name a strength out loud every day. Praise effort, not perfection. Make it play, not homework. Be the example —
            children copy prayer, kindness and gratitude. Share your feelings weather at dinner time — sunny, cloudy, stormy —
            and remember together: clouds pass, the sun within remains. This is Mother Nature in your language of blessing.
          </p>
          <figure className="mt-8 border-t border-lake/15 pt-8">
            <blockquote className="max-w-4xl text-xl leading-relaxed">
              “Thank you, dear beautiful parents, for saying YES to gift your divine children this magical journey. Encourage
              them to take those joyful steps towards a blooming lotus in each dimension. I am here for you.”
            </blockquote>
            <figcaption className="mt-2 font-semibold text-lotus">Rajalaxmi, nurturing divine parents through the journey</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Roots({ shop }: { shop: Shop }) {
  return (
    <section id="roots" className="section bg-[#e4f1e4]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Image src={sistersArt} alt="Divine Sisters from cultures around the world laughing together beneath flowering trees" sizes="(max-width: 1024px) 92vw, 560px" className="petal aspect-[5/4] w-full object-cover object-[50%_58%]" />
        <div>
          <p className="kicker">The secret every divine mother learns</p>
          <h2 className="h2">Water your roots first. Your divine child blooms in your shade.</h2>
          <p className="mt-6">
            Look at a tree. When it takes care of itself — watering itself, rooting deep into Mother Earth, reaching for the
            sun — it grows so strong that it gives shade to everyone beneath it. <strong>Divine mother, you are that tree.</strong>{" "}
            Parenting is joyful when we role-model and look after ourselves first. Strong within, you give unconditional love
            and acceptance to all around you. That is why the complete journey begins with you, beside your divine child.
          </p>
          <p className="mt-5 font-display text-2xl leading-snug font-semibold text-lotus">Water yourself. Root deep. Radiate like the sun.</p>
          <BuyLink href={shop.bundle.href} className="btn btn-primary mt-7 w-full sm:w-auto">{cta.bundle(shop)}</BuyLink>
          <p className="mt-4 text-base">
            Both journeys {rupees(shop.bundle.price)}{shop.saving > 0 && <> · Save {rupees(shop.saving)}</>} · Less than {perDay(shop.bundle.price)} a day for divine mother and divine child
          </p>
        </div>
      </div>
    </section>
  );
}

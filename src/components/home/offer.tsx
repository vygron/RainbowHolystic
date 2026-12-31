import { Clock, Flower2, HandHeart, Heart, PiggyBank, Rainbow, Sun, TreeDeciduous } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import rajalaxmi from "@/assets/rajalaxmi.jpg";
import { BuyLink } from "@/components/products/buy-link";
import { CoachingDialog } from "./coaching-dialog";
import { CheckoutExtra, MoreCourses } from "@/components/products/courses";
import { Video } from "@/components/ui/video";
import { faqs } from "@/lib/content";
import { perDay, priceCards, type Shop } from "@/lib/products";
import { rupees } from "@/lib/shop/links";
import { CheckList, Heading } from "./parts";

export function Pricing({ shop }: { shop: Shop }) {
  const { quest, bundle, sisters, saving } = shop;
  const worth = [
    { icon: Clock, title: "Your time back", big: "110 minutes, total", text: "About ten happy minutes a day for 11 days — everything done for you. If calmer routines for your divine child save you even ten minutes of reminders a day afterwards, the Quest has paid you back in time within a fortnight." },
    { icon: Heart, title: "Your peace back", big: "A language of blessing", text: "Name a strength out loud every day, praise effort not perfection — and watch bonding blossom." },
    { icon: PiggyBank, title: "Your money, wisely", big: `Under ${perDay(quest.price)} a day`, text: `One special price of ${rupees(quest.price)}, yours to keep and revisit — lessons, workbook, quest cards, badges, certificate and community included free. No subscription, no expensive materials, no live-class fees.` },
  ];
  return (
    <section id="pricing" className="section bg-water">
      <div className="wrap">
        <Heading
          kicker="Special price · One-time · No subscription"
          lede={
            <>
              <p>
                Your divine child journey is <strong>{rupees(quest.price)}</strong>. The complete bundle, roots and bloom together, is{" "}
                <strong>{rupees(bundle.price)}{saving > 0 && ` — save ${rupees(saving)}`}</strong>. Your own Divine Sisters journey is{" "}
                <strong>{rupees(sisters.price)}</strong>.
              </p>
              <p className="text-lg">Every day your divine child is growing, and your divine life is calling you to bloom. Plant these seeds in the early years.</p>
            </>
          }
        >
          Begin today, with love
        </Heading>

        <div className="grid gap-6 lg:grid-cols-3">
          {priceCards(shop).map((p) => {
            const lead = p.id === "quest";
            return (
              <article key={p.id} className={`grid content-start rounded-[2rem] p-7 sm:p-8 lg:row-span-4 lg:grid-rows-subgrid lg:gap-y-0 ${lead ? "bg-lake text-white" : "bg-white"}`}>
                <div>
                  <p className={`text-base font-semibold ${lead ? "text-sun" : "text-lotus"}`}>{p.audience}{p.id === "bundle" && saving > 0 && ` · Save ${rupees(saving)}`}</p>
                  <h3 className="mt-1 text-[1.7rem]">{p.title}</h3>
                  <p className="mt-3 whitespace-pre-line">{p.text}</p>
                </div>
                <div>
                  <p className="flex flex-wrap items-baseline gap-x-3 pt-6">
                    <strong className="text-5xl leading-none">{p.price}</strong>
                    {p.was && <s className="text-base">{p.was}</s>}
                  </p>
                  <p className="mt-3 text-base">{p.terms}</p>
                  <p className="font-semibold">{p.daily}</p>
                </div>
                <BuyLink href={p.href} className={`btn my-6 self-start ${lead ? "btn-sun" : "btn-primary"}`}>{p.cta}</BuyLink>
                <CheckList items={p.included} tone={lead ? "text-sun" : "text-lotus"} />
              </article>
            );
          })}
        </div>

        <p className="mt-10 max-w-3xl text-base">
          Tap any button to add a journey to your cart, then check out from there. Prefer to talk first? DM{" "}
          <strong>@rainbowholysticfoundation</strong> on Instagram. Digital journeys are final sale; if you ever have an
          access problem, we will fix it for you.
        </p>

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {worth.map(({ icon: Icon, title, big, text }) => (
            <li key={title} className="border-t-2 border-lake/20 pt-6">
              <p className="flex items-center gap-2.5 font-semibold text-lotus"><Icon aria-hidden size={24} />{title}</p>
              <h3 className="mt-2 text-2xl">{big}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>

        {shop.more.length > 0 && <MoreCourses courses={shop.more} />}

        {(shop.ebook.onSale || shop.plate.onSale) && (
          <div className="mt-16">
            <h3 className="text-3xl">Go deeper in awareness</h3>
            <p className="mt-2 mb-7">Deepen conscious eating and daily rhythms for your divine family.</p>
            <div className="grid gap-6 md:grid-cols-2">
              <CheckoutExtra kicker="Add at checkout" product={shop.ebook} />
              <CheckoutExtra kicker="Checkout-page exclusive" product={shop.plate} />
            </div>
          </div>
        )}

        <article id="coaching" className="mt-6 grid gap-10 rounded-[2rem] bg-lake p-7 text-white sm:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 font-semibold text-sun">Want Rajalaxmi beside you personally?</p>
            <h3 className="text-3xl">Personal coaching, for a few families at a time</h3>
            <p className="mt-4">
              The journeys are self-paced with community support. For personalised guidance to awaken divine life awareness in
              your home’s rhythms, Rajalaxmi opens a small number of 1:1 places — when they are full, they are full.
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

export function Faq({ shop }: { shop: Shop }) {
  const questions = faqs({
    quest: rupees(shop.quest.price),
    sisters: rupees(shop.sisters.price),
    bundle: rupees(shop.bundle.price),
    saving: shop.saving > 0 ? rupees(shop.saving) : null,
    plate: rupees(shop.plate.offerPrice ?? shop.plate.price),
    plateFull: shop.plate.offerPrice ? rupees(shop.plate.price) : null,
  });
  return (
    <section id="faq" className="section">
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

const nature = [[Sun, "Sun within"], [TreeDeciduous, "Strong tree"], [Rainbow, "Rainbow"], [Flower2, "Lotus"], [HandHeart, "Mother Nature, always with us"]] as const;

export function Closing({ shop }: { shop: Shop }) {
  const { quest, bundle, sisters, saving } = shop;
  return (
    <section className="section bg-lake text-white">
      <div className="wrap">
        <div className="max-w-4xl">
          <p className="mb-3 font-semibold text-sun">Your divine family’s lotus is ready to bloom</p>
          <h2 className="text-[clamp(2.1rem,5vw,3.6rem)]">Every day your divine child is growing. Let these 11 days grow the divine life within.</h2>
          <p className="mt-6 text-xl leading-relaxed">
            Awareness is the entry point. From awareness, your divine child blossoms further — body, plate, feelings, routines,
            learning, money and inner light, connected with Mother Nature in earth, water, fire, air and space. The clouds will
            pass; the radiating sun within your divine child — and within you — is already shining.
          </p>
          <p className="mt-4">
            Do not wait to water your roots. Like the strong tree, your divine family grows in your shade, beneath the rainbow,
            blooming like the lotus. Begin today, with love.
          </p>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
          {nature.map(([Icon, text]) => <li key={text} className="flex items-center gap-2"><Icon aria-hidden size={22} className="text-sun" />{text}</li>)}
        </ul>

        <div className="mt-14 grid items-center gap-8 border-t border-white/20 pt-14 md:grid-cols-[260px_1fr] md:gap-12">
          {shop.invitationVideo ? (
            <Video url={shop.invitationVideo} title="A short invitation from Rajalaxmi" />
          ) : (
            <Image src={rajalaxmi} alt="Rajalaxmi Chandran, smiling" sizes="260px" className="petal w-full max-w-[260px]" />
          )}
          <figure>
            <figcaption className="font-display text-2xl font-semibold">A short invitation from Rajalaxmi</figcaption>
            <blockquote className="mt-3 max-w-2xl text-xl leading-relaxed sm:text-2xl">
              “Namaste, Divine Sister. Come, awaken to the divine life within your divine child, your home and yourself — one
              petal, ten happy minutes, one joyful day at a time.”
            </blockquote>
          </figure>
        </div>

        <p className="mt-14 max-w-4xl text-xl leading-relaxed">
          Eleven days. Ten happy minutes a day. One petal, one quest, one proud little star at a time — until your divine family
          lives awake to the divine life within — sun shining, roots watered, lotus blooming — in gratitude, calm and inner light.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BuyLink href={quest.href} className="btn btn-sun">Begin Today — {rupees(quest.price)}</BuyLink>
          <Link href="#pricing" className="btn border-2 border-white hover:bg-white hover:text-lake">Compare the journeys</Link>
        </div>
        <p className="mt-6 text-base text-white/85">
          Divine child {rupees(quest.price)} · Complete bundle {rupees(bundle.price)}{saving > 0 && <>, save {rupees(saving)}</>} · Divine Sister {rupees(sisters.price)} · 300+ divine families
        </p>
      </div>
    </section>
  );
}

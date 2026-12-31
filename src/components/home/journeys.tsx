import Image from "next/image";
import bridge from "@/assets/art-global-bridge.webp";
import childrenArt from "@/assets/art-global-children.webp";
import sistersArt from "@/assets/art-global-sisters.webp";
import rajalaxmi from "@/assets/rajalaxmi.jpg";
import { BookCover } from "@/components/products/book-cover";
import { BuyLink } from "@/components/products/buy-link";
import { PreviewLinks } from "@/components/products/courses";
import { DetailsLink } from "@/components/products/details-link";
import { Video } from "@/components/ui/video";
import { credentials, stats, videoStories } from "@/lib/content";
import { perDay, type Shop } from "@/lib/products";
import { rupees } from "@/lib/shop/links";
import { cta, Heading } from "./parts";

const storyArt = { children: childrenArt, sisters: sistersArt, bridge };

export function Journeys({ shop }: { shop: Shop }) {
  const { quest, bundle, sisters } = shop;
  return (
    <section id="journeys" className="section bg-water">
      <div className="wrap">
        <Heading
          kicker="Divine journeys for your whole family"
          lede={<p>A divine child journey to nurture your little one. The complete picture — roots and bloom together. And Divine Sister, a journey of your own, to awaken the divine woman within. Begin today, with love.</p>}
        >
          For your divine child. Together as a family. For you, Divine Sister.
        </Heading>

        {quest.onSale && (
          <article className="grid overflow-hidden rounded-[2.5rem] bg-white lg:grid-cols-2">
            <Image src={quest.picture ?? childrenArt} alt={quest.picture ? "" : "Joyful children from cultures around the world drawing rainbows and lotus flowers beneath a glowing golden lotus"} width={1120} height={1120} sizes="(max-width: 1024px) 92vw, 580px" className="h-64 w-full object-cover object-[50%_58%] sm:h-96 lg:h-full" />
            <div className="self-center p-7 sm:p-12">
              <p className="font-semibold text-lotus">For Divine Children · Ages 3+</p>
              <h3 className="mt-1 text-3xl sm:text-4xl">{quest.nameOr("The Rainbow Lotus Quest")}</h3>
              <p className="mt-4 whitespace-pre-line">
                {quest.textOr("An 11-day journey nurturing divine children — body, plate, feelings, space, technology, sleep, routines, relationships, learning, money, contribution and inner light — through video lessons, a colourful workbook, daily quest cards, badges and Light Points. Make it play, not homework.")}
              </p>
              <PreviewLinks product={quest} />
              <DetailsLink id={quest.id} name={quest.name} />
              <p className="mt-6 leading-tight"><span className="text-base">Special price: </span><strong className="text-4xl">{rupees(quest.price)}</strong></p>
              <p className="mt-1 text-base text-lake-soft">{quest.regularPrice && <>Full value: <s>{rupees(quest.regularPrice)}</s> · </>}less than {perDay(quest.price)} a day</p>
              <BuyLink href={quest.href} className="btn btn-primary mt-6 w-full sm:w-auto">{cta.quest(shop)}</BuyLink>
            </div>
          </article>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[7fr_5fr]">
          {bundle.onSale && (
            <article className="flex flex-col rounded-[2.5rem] bg-butter p-7 sm:p-10">
              {bundle.picture ? (
                <Image src={bundle.picture} alt="" width={1000} height={800} className="petal mb-8 h-auto w-full" />
              ) : (
                <div className="mx-auto mb-9 grid w-full max-w-md grid-cols-2 gap-4 sm:gap-6">
                  <BookCover book="children" className="-rotate-2" />
                  <BookCover book="sisters" className="translate-y-3 rotate-2" />
                </div>
              )}
              <p className="font-semibold text-lotus">The complete journey{shop.saving > 0 && ` · Save ${rupees(shop.saving)}`}</p>
              <h3 className="mt-1 text-3xl">{bundle.nameOr("Roots & Bloom — The Family Bundle")}</h3>
              <p className="mt-3 whitespace-pre-line">
                {bundle.textOr("Divine mother and divine child, side by side, for 11 days. Water your roots first, and your divine child blooms in your shade — one shared language of blessing, gratitude and joy at the same table. Do not wait. Journey together today.")}
              </p>
              <PreviewLinks product={bundle} />
              <DetailsLink id={bundle.id} name={bundle.name} />
              <div className="mt-auto pt-6">
                <p className="leading-tight"><span className="text-base">Bundle price: </span><strong className="text-4xl">{rupees(bundle.price)}</strong> for both journeys</p>
                {shop.saving > 0 && <p className="mt-1 text-base"><s>{rupees(shop.separately)} separately</s></p>}
                <BuyLink href={bundle.href} className="btn btn-primary mt-5 w-full">{cta.bundle(shop)}</BuyLink>
              </div>
            </article>
          )}
          {sisters.onSale && (
            <article className="flex flex-col rounded-[2.5rem] bg-white p-7 sm:p-10">
              <Image src={sisters.picture ?? sistersArt} alt="" width={900} height={600} sizes="(max-width: 1024px) 92vw, 460px" className="petal-flip mb-7 aspect-[3/2] w-full object-cover object-[50%_55%]" />
              <p className="font-semibold text-lotus">For Divine Sisters</p>
              <h3 className="mt-1 text-3xl">{sisters.nameOr("Divine Sisters Life Vision Journey")}</h3>
              <p className="mt-3 whitespace-pre-line">
                {sisters.textOr("Welcome, Divine Sister. Eleven days. Twelve petals. One joyful step each day — tiny, tiny steps with joy. Awaken the divine woman within: calm within, joyful routines, loving relationships, financial abundance and inner light, ending with your one-page Divine Life Vision and signed Divine Promise. Begin now.")}
              </p>
              <PreviewLinks product={sisters} />
              <DetailsLink id={sisters.id} name={sisters.name} />
              <div className="mt-auto pt-6">
                <p className="leading-tight"><span className="text-base">Special price: </span><strong className="text-4xl">{rupees(sisters.price)}</strong></p>
                {sisters.regularPrice && <p className="mt-1 text-base text-lake-soft">Full value: <s>{rupees(sisters.regularPrice)}</s></p>}
                <BuyLink href={sisters.href} className="btn btn-outline mt-5 w-full">{cta.sisters(shop)}</BuyLink>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export function Rajalaxmi() {
  return (
    <section className="section">
      <div className="wrap grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
        <figure className="mx-auto w-full max-w-[320px] lg:sticky lg:top-28 lg:mx-0 lg:self-start">
          <Image src={rajalaxmi} alt="Rajalaxmi Chandran, smiling" sizes="320px" className="petal w-full border border-line" />
          <figcaption className="mt-4 text-center lg:text-left">
            <strong className="block font-display text-xl">With Raji</strong>
            Women &amp; Children Divine Life Coach · mother of two divine daughters
          </figcaption>
        </figure>
        <div>
          <p className="kicker">Namaste, Divine Sister</p>
          <h2 className="h2">I’m Rajalaxmi Chandran — and this journey began in my own home.</h2>
          <div className="mt-6 grid max-w-[68ch] gap-4">
            <p>
              I’m a Women &amp; Children Divine Life Coach, founder of Rainbow Holystic Foundation, and a mother of two
              divine daughters. Like you, I wanted my divine daughters to grow up calm, joyful and purposeful — rooted in
              spiritual wisdom, not just marks and screens.
            </p>
            <p>
              I did not create these journeys only to teach life skills. I created them because{" "}
              <strong>the divine life is already within every divine child, every divine sister and every divine family home</strong>{" "}
              — waiting to be noticed, honoured and lived. When that awareness awakens, gratitude deepens, choices become
              conscious, and calm habits grow naturally, like fruit from a healthy root.
            </p>
            <p>
              So I wove everything I teach into one gentle framework: the <strong>12-Petal Rainbow Lotus of Holistic
              Wellbeing</strong>, aligned with the Panchakosha — body, energy, mind, intellect and soul — and with Mother
              Nature’s five elements: earth, water, fire, air and space. The sun within us, the tree that waters itself and
              gives shade, the rainbow, the lotus: nature is my language of blessing, and I encourage every divine child and
              every divine sister to live connected with Mother Nature. Conscious eating, good use of technology, emotional
              wellbeing, joyful routines, financial wisdom, loving relationships and spiritual growth, one petal at a time.
            </p>
            <p>
              In my own home I learned this first: <strong>water your roots first</strong>, and your divine children bloom in
              your shade. Be the example — children copy prayer, kindness and gratitude. Today, 300+ divine families worldwide
              have bloomed with these petals. Imagine your divine child proudly showing you their Lotus Star Chart, aware of
              their own inner light… and you, closing your journal at night, peaceful, grateful and clear about the divine
              life you are creating.
            </p>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2">
            {credentials.map((c) => <li key={c} className="rounded-full bg-water px-4 py-1.5 text-base font-semibold">{c}</li>)}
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

export function VideoStories({ shop }: { shop: Shop }) {
  const videos = (shop.testimonials ?? []).filter((t) => t.videoUrl);
  return (
    <section className="section bg-lake text-white">
      <div className="wrap">
        <Heading
          light
          kicker="See the vision journey come alive"
          lede={<p>A family nurturing divine children, a Divine Sister, and a divine family sharing their Day 11 vision of a home awake to divine life. Kept anonymous, with no names.</p>}
        >
          Hear it from our divine families
        </Heading>
        <div role="region" aria-label="Family stories" tabIndex={0} className="swipe gap-6 md:grid md:grid-cols-3 md:gap-8">
          {videos.length > 0
            ? videos.map((v) => (
                <article key={v.id}>
                  <Video url={v.videoUrl} title={v.text || "Video testimonial"} />
                  {v.text && <blockquote className="mt-5 whitespace-pre-line">“{v.text}”</blockquote>}
                  <p className="mt-3 text-base text-white/80">{[v.author, v.context].filter(Boolean).join(" · ")}</p>
                </article>
              ))
            : videoStories.map((v) => (
                <article key={v.title}>
                  <Image src={storyArt[v.image]} alt="" sizes="(max-width: 768px) 92vw, 370px" className="petal aspect-[4/3] w-full object-cover object-[50%_60%]" />
                  <h3 className="mt-5 font-sans text-base font-semibold text-sun">{v.label}</h3>
                  <blockquote className="mt-2 text-xl leading-snug font-semibold">“{v.quote}”</blockquote>
                  <p className="mt-3 text-base text-white/80">{v.by}</p>
                </article>
              ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <BuyLink href={shop.quest.href} className="btn btn-sun">{cta.quest(shop)}</BuyLink>
          <BuyLink href={shop.bundle.href} className="btn border-2 border-white hover:bg-white hover:text-lake">{cta.bundle(shop)}</BuyLink>
        </div>
      </div>
    </section>
  );
}

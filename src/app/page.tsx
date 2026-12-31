import type { Metadata } from "next";
import { Awakens, DayEleven, Hero, Roots, SunSection } from "@/components/home/awaken";
import { Ages, Books, HowItWorks, Moments, Petals } from "@/components/home/inside";
import { Journeys, Rajalaxmi, VideoStories } from "@/components/home/journeys";
import { Closing, Faq, Pricing } from "@/components/home/offer";
import { Bonuses, Fit, SisterWelcome, Stories } from "@/components/home/stories";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StickyBar } from "@/components/home/sticky-bar";
import { StructuredData } from "@/components/ui/structured-data";
import { getShop, searchFacts } from "@/lib/products";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const shop = await getShop();
  return (
    <>
      <StructuredData items={searchFacts(shop)} />
      <SiteHeader />
      <main>
        <Hero shop={shop} />
        <SunSection shop={shop} />
        <DayEleven shop={shop} />
        <Awakens />
        <Roots shop={shop} />
        <Journeys shop={shop} />
        <Rajalaxmi />
        <VideoStories shop={shop} />
        <HowItWorks />
        <Moments />
        <Ages shop={shop} />
        <Books />
        <Petals shop={shop} />
        <Stories shop={shop} />
        <Bonuses />
        <Fit />
        <SisterWelcome shop={shop} />
        <Pricing shop={shop} />
        <Faq shop={shop} />
        <Closing shop={shop} />
      </main>
      <SiteFooter />
      {shop.quest.onSale && <StickyBar price={shop.quest.price} href={shop.quest.href} />}
    </>
  );
}

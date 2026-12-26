import Image from "next/image";
import logo from "@/assets/logo.jpg";
import { INSTAGRAM } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="pt-14 pb-32 md:pb-14">
      <div className="wrap grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
        <Image src={logo} alt="Rainbow Holystic Foundation logo — a woman in prayer on a pink lotus under a rainbow" width={140} height={140} />
        <div className="max-w-2xl text-base">
          <p className="font-display text-xl font-semibold">Rainbow Holystic Foundation</p>
          <p className="mt-2">
            Founded by Rajalaxmi Chandran, Women &amp; Children Divine Life Coach — empowering women and children to live
            calm, joyful and purposeful lives rooted in spiritual wisdom.
          </p>
          <p className="mt-3">
            Follow along:{" "}
            <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-lotus underline">
              {INSTAGRAM.handle}
            </a>{" "}
            on Instagram · Digital journeys are final sale; access problems will always be fixed.
          </p>
        </div>
      </div>
    </footer>
  );
}

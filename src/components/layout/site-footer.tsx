import Image from "next/image";
import logo from "@/assets/logo.jpg";
import { PolicyLinks } from "@/components/policies/policy-links";
import { INSTAGRAM } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="pt-14 pb-32 md:pb-14">
      <div className="wrap grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
        <Image src={logo} alt="Rainbow Holystic Foundation logo — a woman in prayer on a pink lotus under a rainbow" width={140} height={140} />
        <div className="max-w-2xl text-base">
          <p className="font-display text-xl font-semibold">Rainbow Holystic Foundation</p>
          <p className="mt-2">
            Founded by Rajalaxmi Chandran, Women &amp; Children Divine Life Coach — nurturing divine sisters and
            divine children to awaken to the divine life within, and to live calm, joyful and purposeful lives rooted in
            spiritual wisdom and connected with Mother Nature — the sun within, the strong tree, the rainbow and the lotus.
          </p>
          <p className="mt-3">
            Follow along:{" "}
            <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-lotus underline">
              {INSTAGRAM.handle}
            </a>{" "}
            on Instagram · Digital journeys are final sale; access problems will always be fixed.
          </p>
          <PolicyLinks className="mt-3 flex flex-wrap gap-x-5" linkClassName="inline-block py-1.5 font-semibold underline underline-offset-4 hover:text-lotus" />
        </div>
      </div>
    </footer>
  );
}

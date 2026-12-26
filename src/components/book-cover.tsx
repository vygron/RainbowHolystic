import Image from "next/image";
import children from "@/assets/art-global-children.webp";
import sisters from "@/assets/art-global-sisters.webp";

const books = {
  children: { art: children, kicker: "For Divine Children", title: "My Rainbow Lotus Quest", sub: "11 days of fun, games & growing with joy" },
  sisters: { art: sisters, kicker: "For Divine Sisters", title: "Divine Life Vision & Joyful Abundance", sub: "Live life to the fullest with joy and bliss" },
};

/** A workbook cover: art on top, title plate below. */
export function BookCover({ book, className = "" }: { book: keyof typeof books; className?: string }) {
  const { art, kicker, title, sub } = books[book];
  return (
    <div className={`overflow-hidden rounded-r-2xl rounded-l-md border-l-8 border-lake bg-white shadow-[0_18px_40px_-18px_rgb(18_54_74/.55)] ${className}`}>
      <Image src={art} alt="" sizes="(max-width: 640px) 45vw, 300px" className="aspect-square w-full object-cover object-[50%_62%]" />
      <div className="px-3 py-4 text-center sm:px-5">
        <p className="text-sm font-semibold text-lotus">{kicker}</p>
        <p className="mt-1 font-display text-lg font-semibold leading-tight sm:text-xl">{title}</p>
        <p className="mt-2 text-sm leading-snug">{sub}</p>
      </div>
    </div>
  );
}

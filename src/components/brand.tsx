import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.jpg";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Rainbow Holystic Foundation — home">
      <Image src={logo} alt="" width={56} height={56} className="size-13" />
      <span className="font-display text-lg font-semibold leading-tight sm:text-xl">
        Rainbow Holystic
        <span className="block font-sans text-sm font-semibold text-lotus">Foundation</span>
      </span>
    </Link>
  );
}

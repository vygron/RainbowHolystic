import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import art from "@/assets/art-global-bridge.webp";
import { PageFrame } from "@/components/layout/page-frame";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageFrame>
      <main className="bg-water py-14 md:py-20">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl">This page has drifted away</h1>
            <p className="mt-4 max-w-[48ch]">The address may have changed, or it has a small spelling mistake. The journeys are all waiting for you on our home page.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">Go to the home page</Link>
              <Link href="/#pricing" className="btn bg-white">See the journeys</Link>
            </div>
          </div>
          <Image src={art} alt="" sizes="(width < 48rem) 100vw, 33rem" className="rounded-3xl" />
        </div>
      </main>
    </PageFrame>
  );
}

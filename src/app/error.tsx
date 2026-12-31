"use client";

import { Brand } from "@/components/layout/brand";
import { support } from "@/lib/shop/config";

/** Shown when a page could not be loaded. */
export default function PageError({ retry }: { retry: () => void }) {
  return (
    <main className="grid min-h-dvh content-center py-14">
      <div role="alert" className="wrap grid justify-items-center gap-5 text-center">
        <Brand />
        <h1 className="mt-4 text-4xl md:text-5xl">Something went wrong</h1>
        <p className="max-w-[48ch]">We couldn’t load this page just now. Please try again in a moment.</p>
        <button type="button" onClick={retry} className="btn btn-primary cursor-pointer">Try again</button>
        <a href={support.href} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold underline underline-offset-4">{support.label}</a>
      </div>
    </main>
  );
}

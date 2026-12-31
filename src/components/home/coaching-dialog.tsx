"use client";

import { useRef, useState } from "react";
import { INSTAGRAM } from "@/lib/content";

export function CoachingDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText("COACHING");
      setMessage(`Copied “COACHING” — now paste it in your Instagram DM to ${INSTAGRAM.handle}`);
    } catch {
      setMessage(`Please type COACHING in your Instagram DM to ${INSTAGRAM.handle}`);
    }
  }

  return (
    <>
      <button
        type="button"
        className="btn btn-sun"
        onClick={() => { setMessage(""); dialog.current?.showModal(); }}
      >
        DM “COACHING” to enquire
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="dm-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(30rem,calc(100%-2rem))] rounded-3xl bg-white text-lake"
      >
        <div className="p-7 sm:p-9">
          <p className="kicker">Personal coaching</p>
          <h3 id="dm-title" className="text-2xl">Personal coaching with Rajalaxmi</h3>
          <p className="mt-3">
            Coaching places are personal and few. DM this word to{" "}
            <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline [overflow-wrap:anywhere]">
              {INSTAGRAM.handle}
            </a>{" "}
            on Instagram and Rajalaxmi will guide you personally.
          </p>
          <div className="my-5 rounded-2xl bg-butter p-5 text-center">
            <p className="font-display text-3xl font-semibold">COACHING</p>
            <p className="text-base">Send this one word as your Instagram DM</p>
          </div>
          <div className="grid gap-3">
            <button type="button" className="btn btn-primary" onClick={copy}>Copy the DM word</button>
            <p aria-live="polite" className="text-center text-base empty:hidden">{message}</p>
            <button type="button" className="btn btn-outline" onClick={() => dialog.current?.close()}>Continue exploring</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

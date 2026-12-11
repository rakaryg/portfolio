"use client";

import { useState } from "react";
import Dialog from "./Dialog";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-label="Introduction"
      className="pb-6 border-b border-dotted border-[#c9c6bc]"
    >
      <p className="font-heading text-[17px] sm:text-[18px] text-[#222222] leading-[1.55] mb-4">
        Just a random guy who loves gaming but is somehow forced into coding.
      </p>

      <div className="flex flex-wrap items-center gap-4 text-[12px]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="classic-btn-green px-3.5 py-1.5 rounded-[2px] text-[12px] font-bold cursor-pointer"
        >
          About Me &raquo;
        </button>

        <a
          href="#books"
          className="text-[#1a4e8a] hover:text-[#006600] underline"
        >
          Jump to bookshelf &darr;
        </a>
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} title="About Me">
        <p>Just scroll don&apos;t be lazy</p>
      </Dialog>
    </section>
  );
}

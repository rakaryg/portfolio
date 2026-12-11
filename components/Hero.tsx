"use client";

import { useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import Dialog from "./Dialog";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section aria-label="Introduction" className="web2-panel overflow-hidden">
      <div className="web2-panel-header px-4 py-2 flex items-center justify-between">
        <span className="text-[12px] font-bold font-heading text-[#1c4670] uppercase tracking-wide">
          Welcome
        </span>
        <span className="text-[11px] text-[#4f6275]">Profile &amp; Intro</span>
      </div>

      <div className="p-4 sm:p-5 bg-gradient-to-b from-[#ffffff] to-[#f6f9fc] grid grid-cols-1 md:grid-cols-[1fr_235px] gap-5 items-start">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold font-heading text-[#133d6b] leading-tight mb-1">
            Raka Ryandra Guntara
          </h1>
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#008000] mb-2">
            Fullstack Engineer
          </p>
          <div
            aria-hidden="true"
            className="h-[2px] w-16 bg-gradient-to-r from-[#008000] to-[#2d72b8] mb-3"
          />

          <p className="text-[#33465a] text-[13px] sm:text-[14px] leading-relaxed max-w-xl mb-4">
            Just a random guy who loves gaming but is somehow forced into
            coding.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="web2-gloss-green px-4 py-1.5 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>About Me</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href="#books"
              className="web2-btn-silver px-3.5 py-1.5 rounded-[4px] text-[12px] font-semibold inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#1c5796]" aria-hidden="true" />
              <span>Browse Library</span>
            </a>
          </div>
        </div>

        {/* Classic Sidebar Profile Box */}
        <aside className="bg-[#f4f8fc] border border-[#b8cadc] rounded-[4px] overflow-hidden text-[12px]">
          <div className="bg-[#e2ecf6] border-b border-[#b8cadc] px-3 py-1.5 font-bold font-heading text-[#1c4670] text-[11px] uppercase tracking-wider">
            Quick Info
          </div>
          <dl className="divide-y divide-[#dce6f0]">
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <dt className="text-[#4f6275]">Role</dt>
              <dd className="font-semibold text-[#008000] text-right">
                Fullstack Engineer
              </dd>
            </div>
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <dt className="text-[#4f6275]">Experience</dt>
              <dd className="font-semibold text-[#1f2d3d]">4 Stacks</dd>
            </div>
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <dt className="text-[#4f6275]">Library</dt>
              <dd className="font-semibold text-[#1f2d3d]">7 Books</dd>
            </div>
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <dt className="text-[#4f6275]">Reading</dt>
              <dd className="font-semibold text-[#0b5394] text-right">
                Credit of the Fool
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} title="About Me">
        <p className="text-[#1f2d3d]">Just scroll don&apos;t be lazy</p>
      </Dialog>
    </section>
  );
}

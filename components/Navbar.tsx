"use client";

import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const navItems = [
  { id: "top", label: "Home", href: "#top" },
  { id: "projects", label: "Experience", href: "#projects" },
  { id: "books", label: "Library", href: "#books" },
] as const;

export default function Navbar() {
  const [activeTab, setActiveTab] = useState<string>("top");

  return (
    <header>
      {/* Top Utility Strip */}
      <div className="bg-[#eef3f8] border-b border-[#c5d3e2] px-4 sm:px-6 py-1.5 text-[11px] text-[#4f6275] flex flex-wrap items-center justify-between gap-2">
        <span>Welcome to Raka&apos;s Personal Portal</span>

        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex items-center gap-1 text-[#0b5394] hover:text-[#008000] hover:underline"
          >
            <Github size={12} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <span className="text-[#b5c5d6]" aria-hidden="true">
            |
          </span>
          <a
            href="#"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex items-center gap-1 text-[#0b5394] hover:text-[#008000] hover:underline"
          >
            <Linkedin size={12} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <span className="text-[#b5c5d6]" aria-hidden="true">
            |
          </span>
          <a
            href="mailto:your@email.com"
            aria-label="Send email"
            title="Email"
            className="inline-flex items-center gap-1 text-[#0b5394] hover:text-[#008000] hover:underline"
          >
            <Mail size={12} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Classic Web 2.0 Glossy Banner */}
      <div className="web2-gloss-blue px-4 sm:px-6 py-4 text-white border-b">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-[4px] border border-white/45 bg-gradient-to-b from-[#66c966] via-[#239923] to-[#007000] shadow-inner flex items-center justify-center font-heading font-bold text-base tracking-tight text-white shrink-0"
            >
              RR
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold font-heading leading-tight tracking-tight">
                Portfolio
              </div>
              <div className="text-[11px] text-[#dcebf9]">
                Raka Ryandra Guntara &middot; Fullstack Engineer
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0f355c]/55 border border-white/30 text-[#e8f5e9]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#4fe04f] shadow-[0_0_6px_#4fe04f]"
            />
            <span>Online</span>
          </div>
        </div>
      </div>

      {/* Beveled Navigation Tabs */}
      <div className="bg-gradient-to-b from-[#dbe6f2] to-[#c7d7e8] border-b border-[#8fa4bb] px-4 sm:px-6 pt-2">
        <nav
          aria-label="Primary navigation"
          className="flex items-end gap-1.5 overflow-x-auto"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-1.5 text-[12px] font-bold rounded-t-[4px] whitespace-nowrap ${
                  isActive
                    ? "web2-tab-active -mb-px pb-[7px]"
                    : "web2-tab"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

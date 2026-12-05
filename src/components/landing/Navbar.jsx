"use client";

import { useState } from "react";

const links = [
  ["Products", "#products"],
  ["Services", "#services"],
  ["Solutions", "#solutions"],
  ["Company", "#about"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 bg-[#fcfaf8]">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-[7.2%]">
        {/* Brand */}
        <a href="/" className="flex items-center gap-3">
          <span className="flex -skew-x-[25deg] items-center gap-[4px]">
            <span className="h-[27px] w-[10px] rounded-full bg-gradient-to-b from-[#a78bfa] to-[#7654ed]" />
            <span className="mt-1 h-[21px] w-[10px] rounded-full bg-gradient-to-b from-[#ffb18f] to-[#f18b9b]" />
          </span>

          <span
            className="text-[19px] font-extrabold tracking-[-0.8px] text-[#171725]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            BRAND<span className="text-[#7658f5]">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-[13px] font-medium text-[#555461] transition-colors hover:text-[#7658f5]"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Contact */}
        <a
          href="#contact"
          className="hidden h-[43px] items-center gap-3 rounded-full border border-[#e8e3ec] bg-white/60 px-5 text-[12px] font-semibold text-[#242333] transition-all hover:border-[#9279ef] hover:bg-white md:flex"
        >
          Let's talk
          <span className="text-[16px] text-[#7658f5]">↗</span>
        </a>

        {/* Mobile menu */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[#e8e3ec] bg-white md:hidden"
        >
          <span
            className={`h-[1.5px] w-4 bg-[#171725] transition ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
          />
          <span
            className={`h-[1.5px] w-4 bg-[#171725] transition ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="absolute left-0 top-full w-full border-t border-[#eeeaf0] bg-[#fcfaf8] px-6 py-5 shadow-lg md:hidden">
          <div className="flex flex-col">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-[#eeeaf0] py-4 text-sm font-medium text-[#333142]"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-full bg-[#171725] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Let's talk ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

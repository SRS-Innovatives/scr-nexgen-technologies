"use client";

import {
  FiArrowUpRight,
  FiInstagram,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

const COMPANY_NAME = "YOUR COMPANY";
const COMPANY_EMAIL = "hello@yourcompany.com";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Home", "#home"],
      ["About", "#about"],
      ["What we build", "#what-we-build"],
      ["Why work with us", "#why-us"],
    ],
  },
  {
    title: "Our work",
    links: [
      ["Our products", "#products"],
      ["SCOMS", "#products"],
      ["CreatorMotion", "#products"],
      ["Client projects", "#projects"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Custom software", "#what-we-build"],
      ["ERP solutions", "#what-we-build"],
      ["Automation", "#what-we-build"],
      ["Product development", "#what-we-build"],
    ],
  },
  {
    title: "Connect",
    links: [
      ["Email us", `mailto:${COMPANY_EMAIL}`],
      ["Instagram", "#"],
      ["LinkedIn", "#"],
      ["GitHub", "#"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F4EFFB] text-[#292638]">
      {/* Organic wave transition */}
      <div className="relative h-[100px] overflow-hidden sm:h-[145px]">
        <div className="absolute inset-0 bg-[#FCFAF8]" />

        <svg
          viewBox="0 0 1600 180"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="footerWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D8C4F4" />
              <stop offset="42%" stopColor="#E8DDF4" />
              <stop offset="72%" stopColor="#DCEAF1" />
              <stop offset="100%" stopColor="#F0DCD9" />
            </linearGradient>
            <linearGradient id="footerWave2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C6A9ED" stopOpacity=".5" />
              <stop offset="55%" stopColor="#E6D8F0" stopOpacity=".35" />
              <stop offset="100%" stopColor="#D6E8EB" stopOpacity=".5" />
            </linearGradient>
          </defs>

          <path
            d="M0 45 C180 115 300 135 480 85 C680 25 810 15 1000 80 C1200 145 1370 135 1600 50 L1600 180 L0 180 Z"
            fill="url(#footerWave)"
          />

          <path
            d="M0 70 C210 145 340 155 530 105 C730 45 840 35 1030 95 C1230 160 1400 155 1600 75"
            stroke="white"
            strokeWidth="2"
            strokeOpacity=".65"
          />

          <path
            d="M0 25 C180 85 310 100 490 60 C690 15 830 0 1010 55 C1210 115 1390 110 1600 30"
            stroke="url(#footerWave2)"
            strokeWidth="28"
            strokeOpacity=".6"
          />
        </svg>
      </div>

      {/* Footer body */}
      <div className="relative px-6 pb-5 pt-12 sm:px-10 sm:pt-16 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          {/* Brand and navigation */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.25fr_2.75fr]">
            {/* Brand */}
            <div className="col-span-2 max-w-[290px] md:col-span-1">
              <a href="#home" className="inline-flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8966F3] text-sm font-bold text-white">
                  {COMPANY_NAME.charAt(0)}
                </span>

                <span className="font-[var(--font-manrope)] text-lg font-bold tracking-[-0.05em]">
                  {COMPANY_NAME}
                </span>
              </a>

              <p className="mt-5 max-w-[250px] text-xs leading-6 text-[#777486]">
                Building thoughtful digital experiences through technology,
                engineering and ideas.
              </p>

              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#514B60] transition-colors hover:text-[#8966F3]"
              >
                {COMPANY_EMAIL}
                <FiArrowUpRight size={13} />
              </a>
            </div>

            {/* Link columns */}
            <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:col-span-1">
              {footerGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-5 text-[10px] font-semibold text-[#9991A5]">
                    {group.title}
                  </h3>

                  <ul className="space-y-3.5">
                    {group.links.map(([label, href]) => (
                      <li key={label}>
                        <a
                          href={href}
                          className="group inline-flex items-center gap-1 text-[11px] font-medium text-[#393448] transition-colors hover:text-[#8966F3]"
                        >
                          {label}
                          <FiArrowUpRight
                            size={10}
                            className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Copyright and social */}
          <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#DCD3E6] pt-6 sm:flex-row sm:items-center">
            <p className="text-[10px] text-[#898294]">
              © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="transition-colors hover:text-[#8966F3]"
              >
                <FiInstagram size={16} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="transition-colors hover:text-[#8966F3]"
              >
                <FiLinkedin size={16} />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="transition-colors hover:text-[#8966F3]"
              >
                <FiGithub size={16} />
              </a>
            </div>
          </div>

          {/* Oversized brand wordmark */}
          <div className="relative mt-8 overflow-hidden">
            <a
              href="#home"
              aria-label={`${COMPANY_NAME} - Back to top`}
              className="block whitespace-nowrap text-center font-[var(--font-manrope)] text-[clamp(4rem,16.5vw,14.5rem)] font-semibold leading-[0.8] tracking-[-0.095em] text-[#292638] transition-colors duration-500 hover:text-[#8966F3]"
            >
              {COMPANY_NAME}
            </a>
          </div>

          {/* Bottom spacing */}
          <div className="mt-8 flex justify-between pb-2 text-[8px] font-semibold tracking-[0.18em] text-[#9B94A5]">
            <span>DESIGNED WITH INTENTION</span>
            <a href="#home" className="hover:text-[#8966F3]">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

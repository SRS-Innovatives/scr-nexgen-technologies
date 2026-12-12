"use client";

import {
  FiArrowUpRight,
  FiInstagram,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

const COMPANY_NAME = "SCR NexGen Technologies";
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

function FooterWave() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-[240px] overflow-hidden sm:h-[280px]">
      <svg
        viewBox="0 0 1600 280"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="scrWaveMain"
            x1="0"
            y1="0"
            x2="1600"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#8966F3" />
            <stop offset=".28" stopColor="#B69AEF" />
            <stop offset=".57" stopColor="#D1C0EF" />
            <stop offset=".78" stopColor="#B9DCEB" />
            <stop offset="1" stopColor="#E9A18E" />
          </linearGradient>

          <linearGradient
            id="scrWaveSecondary"
            x1="0"
            y1="0"
            x2="1600"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#C5A9F0" />
            <stop offset=".5" stopColor="#E1D5F3" />
            <stop offset=".78" stopColor="#DCECF1" />
            <stop offset="1" stopColor="#F3D9D1" />
          </linearGradient>

          <linearGradient
            id="scrWaveHighlight"
            x1="0"
            y1="0"
            x2="1600"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".8" />
            <stop offset=".55" stopColor="#FFFFFF" stopOpacity=".55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".7" />
          </linearGradient>
        </defs>

        {/* Soft, broad background ribbon */}
        <path
          d="
            M-100 72
            C150 28 250 15 430 65
            C620 120 750 170 930 135
            C1150 92 1320 10 1700 35
          "
          stroke="url(#scrWaveSecondary)"
          strokeWidth="100"
          strokeLinecap="round"
          opacity=".22"
        />

        {/* Main thick flowing ribbon */}
        <path
          d="
            M-100 72
            C150 28 250 15 430 65
            C620 120 750 170 930 135
            C1150 92 1320 10 1700 35
          "
          stroke="url(#scrWaveMain)"
          strokeWidth="48"
          strokeLinecap="round"
          opacity=".17"
        />

        {/* Second flowing layer */}
        <path
          d="
            M-100 125
            C150 80 275 65 460 112
            C645 160 760 205 950 170
            C1170 130 1350 55 1700 82
          "
          stroke="url(#scrWaveSecondary)"
          strokeWidth="38"
          strokeLinecap="round"
          opacity=".3"
        />

        {/* Fine upper contour */}
        <path
          d="
            M-100 22
            C150 -22 250 -35 430 15
            C620 70 750 120 930 85
            C1150 42 1320 -40 1700 -15
          "
          stroke="url(#scrWaveHighlight)"
          strokeWidth="1.5"
          opacity=".8"
        />

        {/* Main ribbon highlight */}
        <path
          d="
            M-100 72
            C150 28 250 15 430 65
            C620 120 750 170 930 135
            C1150 92 1320 10 1700 35
          "
          stroke="white"
          strokeWidth="1.8"
          opacity=".75"
        />

        {/* Lower fine contour */}
        <path
          d="
            M-100 160
            C150 115 275 100 460 147
            C645 195 760 240 950 205
            C1170 165 1350 90 1700 117
          "
          stroke="#8966F3"
          strokeWidth="1.2"
          opacity=".16"
        />
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#F4EFFB] text-[#292638]">
      {/* Lower footer wave */}
      <FooterWave />

      <div className="relative z-10 px-6 pb-5 pt-14 sm:px-10 sm:pt-16 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          {/* Brand and navigation */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.25fr_2.75fr]">
            {/* Brand */}
            <div className="col-span-2 max-w-[320px] md:col-span-1">
              <a href="#home" className="inline-flex items-center">
                <img
                  src="/logo.png"
                  alt="SCR NexGen Technologies"
                  className="h-16 w-auto object-contain object-left"
                />
              </a>

              <p className="mt-5 max-w-[270px] text-xs leading-6 text-[#777486]">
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

            {/* Navigation columns */}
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
          <div className="relative mt-16 flex flex-col justify-between gap-5 border-t border-[#DCD3E6] pt-6 sm:flex-row sm:items-center">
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

          {/* Bottom signature */}
          <div className="relative mt-8 flex justify-between pb-2 text-[8px] font-semibold tracking-[0.18em] text-[#9B94A5]">
            <span>DESIGNED WITH INTENTION</span>

            <a href="#home" className="transition-colors hover:text-[#8966F3]">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

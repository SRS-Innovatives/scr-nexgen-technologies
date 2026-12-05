"use client";

import { useRef } from "react";
import {
  FiTarget,
  FiLayers,
  FiMessageCircle,
  FiTrendingUp,
  FiArrowUpRight,
  FiCheck,
  FiCompass,
  FiBox,
  FiCommand,
  FiZap,
} from "react-icons/fi";
import { motion, useInView, useReducedMotion } from "framer-motion";

const principles = [
  {
    number: "01",
    icon: FiTarget,
    title: "Built around your needs",
    description:
      "Every business works differently. We understand your requirements first and shape solutions around the way you actually work.",
    color: "#8966F3",
    tint: "#F1ECFF",
    points: ["Understand the problem", "Define the right solution"],
  },
  {
    number: "02",
    icon: FiLayers,
    title: "Thoughtful engineering",
    description:
      "We focus on building reliable, maintainable software with the right foundations to support your business as it grows.",
    color: "#2699D4",
    tint: "#EAF5FC",
    points: ["Structured development", "Scalable foundations"],
  },
  {
    number: "03",
    icon: FiMessageCircle,
    title: "Clear collaboration",
    description:
      "Good software comes from good communication. We keep the process transparent, involve you in decisions, and value your feedback.",
    color: "#D9826E",
    tint: "#FDF0EC",
    points: ["Open communication", "Feedback-driven process"],
  },
  {
    number: "04",
    icon: FiTrendingUp,
    title: "Designed for what’s next",
    description:
      "We think beyond the initial launch, creating solutions that can evolve with changing requirements and new opportunities.",
    color: "#699B7D",
    tint: "#EFF8F1",
    points: ["Room to evolve", "Long-term thinking"],
  },
];

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-[#8966F3]" />
      <span className="text-[9px] font-bold tracking-[0.19em] text-[#8966F3]">
        {children}
      </span>
    </div>
  );
}

function PrincipleCard({ item, index, reducedMotion }) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? {} : { y: -5 }}
      className="group relative overflow-hidden rounded-[22px] border border-[#EAE5ED] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(40,30,70,0.06)] sm:p-7"
    >
      {/* Soft hover accent */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: item.color }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{
            backgroundColor: item.tint,
            color: item.color,
          }}
        >
          <Icon size={19} />
        </div>

        <span className="font-mono text-[10px] text-[#B4AFBD]">
          / {item.number}
        </span>
      </div>

      <div className="relative z-10 mt-7">
        <h3 className="text-lg font-semibold tracking-[-0.045em] text-[#292638]">
          {item.title}
        </h3>

        <p className="mt-3 min-h-[72px] text-[11px] leading-6 text-[#898695] sm:text-xs">
          {item.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 space-y-3 border-t border-[#F0EDF3] pt-5">
        {item.points.map((point) => (
          <div key={point} className="flex items-center gap-2.5">
            <span
              className="flex h-4 w-4 items-center justify-center rounded-full"
              style={{
                backgroundColor: item.tint,
                color: item.color,
              }}
            >
              <FiCheck size={9} />
            </span>

            <span className="text-[10px] font-medium text-[#777282]">
              {point}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export function OwnProductsPanel() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="relative isolate w-full overflow-hidden rounded-[24px] border border-[#EEEAF3] bg-[#FFFEFF]"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-8%] top-[-160%] h-[380px] w-[50%] rounded-full bg-[#EADFFF]/60 blur-[85px]" />
        <div className="absolute right-[-5%] bottom-[-180%] h-[380px] w-[45%] rounded-full bg-[#E5F1EC]/60 blur-[90px]" />
      </div>

      {/* Flowing ribbon artwork */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg
          viewBox="0 0 1600 300"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbonPurple" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#C99CF5" stopOpacity=".58" />
              <stop offset=".5" stopColor="#DCC4F3" stopOpacity=".3" />
              <stop offset="1" stopColor="#F4EAFB" stopOpacity=".08" />
            </linearGradient>

            <linearGradient id="ribbonPink" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#EACAF0" stopOpacity=".1" />
              <stop offset=".5" stopColor="#E6C9EE" stopOpacity=".38" />
              <stop offset="1" stopColor="#F7EAF3" stopOpacity=".1" />
            </linearGradient>

            <linearGradient id="ribbonMint" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#D8EBE3" stopOpacity=".05" />
              <stop offset="1" stopColor="#D5E9E3" stopOpacity=".5" />
            </linearGradient>
          </defs>

          {/* Main thick wave */}
          <path
            d="M-100 -35 C140 -10 240 95 420 170 C650 265 850 275 1050 220 C1260 165 1450 40 1700 -65 L1700 35 C1450 160 1260 255 1050 275 C820 305 620 260 400 205 C200 155 70 80 -100 75 Z"
            fill="url(#ribbonPurple)"
          />

          {/* Overlapping translucent wave */}
          <path
            d="M-100 5 C150 65 270 155 480 220 C700 290 900 290 1100 225 C1300 160 1480 55 1700 -20 L1700 65 C1460 205 1300 275 1090 290 C850 315 670 290 455 250 C230 205 90 130 -100 115 Z"
            fill="url(#ribbonPink)"
          />

          {/* Mint layer */}
          <path
            d="M780 320 C990 260 1140 210 1300 125 C1440 50 1550 -10 1700 -65 L1700 40 C1530 130 1440 195 1290 245 C1110 310 960 325 780 350 Z"
            fill="url(#ribbonMint)"
          />

          {/* Fine flowing highlights */}
          <path
            d="M-80 25 C170 65 310 185 520 235 C770 300 980 285 1190 200 C1390 120 1530 35 1690 -35"
            stroke="white"
            strokeWidth="2"
            strokeOpacity=".7"
          />

          <path
            d="M-80 95 C170 130 320 220 540 265 C790 320 1000 300 1210 230 C1400 165 1540 85 1690 20"
            stroke="#D9C2EC"
            strokeWidth="2"
            strokeOpacity=".45"
          />
        </svg>
      </div>

      {/* Horizontal CTA content */}
      <div className="relative z-10 flex min-h-[170px] flex-col items-start justify-center gap-6 px-6 py-7 sm:px-9 md:min-h-[180px] md:flex-row md:items-center md:justify-between md:gap-8 md:px-11">
        <div className="max-w-[760px]">
          <div className="mb-3 flex items-center gap-2"></div>

          <h3 className="font-[var(--font-manrope)] text-[23px] font-semibold leading-[1.2] tracking-[-0.05em] text-[#292638] sm:text-[28px] lg:text-[32px]">
            We don't just build for others.
            <br className="hidden sm:block" /> We build our own ideas, too.
          </h3>

          <p className="mt-2 max-w-[540px] text-[11px] leading-5 text-[#777486] sm:text-xs">
            Alongside client solutions, we create and grow our own digital
            products — built from ideas we believe in.
          </p>
        </div>

        <a
          href="#contact"
          className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#8966F3] px-6 py-3.5 text-[11px] font-semibold text-white shadow-[0_5px_18px_rgba(137,102,243,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7655D5] hover:shadow-[0_9px_24px_rgba(137,102,243,0.28)]"
        >
          Work with us
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
            <FiArrowUpRight size={13} />
          </span>
        </a>
      </div>
    </motion.section>
  );
}

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative overflow-hidden bg-[#FCFAF8] px-5 py-20 sm:px-8 sm:py-8 lg:px-12"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#EEE8FF]/50 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#EAF5FC]/50 blur-[110px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Section heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <Eyebrow>WHY WORK WITH US</Eyebrow>

          <div className="mt-4 grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <h2 className="max-w-2xl font-[var(--font-manrope)] text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#191928] sm:text-4xl lg:text-[43px]">
                More than just
                <br />
                <span className="text-[#8D78C8]">writing code.</span>
              </h2>
            </div>

            <p className="max-w-lg text-xs leading-7 text-[#858294] sm:text-sm md:pb-1">
              Technology should solve meaningful problems, not create
              unnecessary complexity. We bring thoughtful planning, practical
              engineering, and collaboration into every project we take on.
            </p>
          </div>
        </motion.div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <PrincipleCard
              key={item.number}
              item={item}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-8 "
        >
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#EEE8FF]/60 blur-[75px]" />

          <div className="group relative isolate overflow-hidden rounded-2xl border border-[#E9E2F5] bg-gradient-to-r from-[#F1ECFF] via-[#F8F5FF] to-[#FDF9FC]">
            {/* Soft lavender atmosphere */}
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-[#C8B8F3]/35 blur-[75px]" />
            <div className="pointer-events-none absolute -bottom-20 left-[35%] -z-10 h-48 w-64 rounded-full bg-[#DCD3FA]/40 blur-[70px]" />

            {/* Flowing lavender waves */}
            <svg
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 125C170 55 270 180 450 115C650 42 740 55 900 105C1040 150 1110 85 1200 65V220H0V125Z"
                fill="#D8CCF5"
                opacity="0.25"
              />
              <path
                d="M0 155C180 90 290 205 485 145C680 85 790 90 950 140C1080 180 1140 125 1200 110"
                stroke="#A992DF"
                strokeWidth="1.2"
                opacity="0.25"
              />
              <path
                d="M0 95C160 35 290 140 470 90C650 40 780 35 940 85C1070 125 1140 65 1200 50"
                stroke="#B8A5E9"
                strokeWidth="1"
                opacity="0.2"
              />
            </svg>

            {/* Content */}
            <OwnProductsPanel />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

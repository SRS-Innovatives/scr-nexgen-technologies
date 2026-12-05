"use client";

import { useRef } from "react";
import {
  FiArrowUpRight,
  FiBox,
  FiLayers,
  FiPlay,
  FiZap,
  FiGrid,
  FiCheck,
  FiBookOpen,
  FiActivity,
  FiMoreHorizontal,
  FiType,
  FiImage,
  FiDownload,
  FiSettings,
  FiClock,
  FiUsers,
  FiBarChart2,
  FiArrowRight,
} from "react-icons/fi";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* -------------------------------------------------------
   PRODUCT DATA
------------------------------------------------------- */

const ownProducts = [
  {
    number: "01",
    name: "SCOMS",
    category: "EDUCATION ERP",
    description:
      "A fully customizable ERP solution designed for schools and colleges. Bring educational operations together with a system that adapts to each institution.",
    tags: ["Schools", "Colleges", "Customizable ERP"],
    color: "#8966F3",
    tint: "#F1ECFF",
    url: "https://scoms-erp-main.vercel.app/",
    type: "erp",
  },
  {
    number: "02",
    name: "CreatorMotion",
    category: "CREATOR SOFTWARE",
    description:
      "A platform for creating animated social media content using ready-to-customize templates. Designed to make content creation more accessible.",
    tags: ["Animated templates", "Content creation", "Creator tools"],
    color: "#D9826E",
    tint: "#FDF0EC",
    url: "#contact",
    type: "creator",
  },
];

const clientProjects = [
  {
    name: "Todo Mock",
    category: "EDUCATION PLATFORM",
    description:
      "An online mock-test platform built to help aspirants practise and prepare through structured tests.",
    tags: ["Mock tests", "Online platform"],
    icon: FiBookOpen,
    color: "#2699D4",
    tint: "#EAF5FC",
    url: "https://todo-mock.vercel.app/",
    type: "education",
  },
  {
    name: "Classic Tyre Retreading",
    category: "BUSINESS SOLUTION",
    description:
      "A digital project for a tyre retreading business, bringing its services and business presence online.",
    tags: ["Business", "Tyre retreading"],
    icon: FiActivity,
    color: "#D9826E",
    tint: "#FDF0EC",
    url: "#contact",
    type: "business",
  },
];

/* -------------------------------------------------------
   SHARED ELEMENTS
------------------------------------------------------- */

function Eyebrow({ children, color = "#8966F3" }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span
        className="text-[9px] font-bold tracking-[0.19em]"
        style={{ color }}
      >
        {children}
      </span>
    </div>
  );
}

function ProductLink({ href, children = "Explore product" }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group inline-flex items-center gap-2 text-[11px] font-semibold text-[#353044] transition-colors hover:text-[#8966F3]"
    >
      {children}
      <FiArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

/* -------------------------------------------------------
   SCOMS INTERFACE PREVIEW
------------------------------------------------------- */

function ScomsPreview({ reducedMotion }) {
  const stats = [
    { label: "Students", value: "2,480", icon: FiUsers },
    { label: "Academics", value: "128", icon: FiBookOpen },
    { label: "Operations", value: "24", icon: FiGrid },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E9E4F0] bg-white shadow-[0_20px_55px_rgba(50,35,80,0.08)]">
      <div className="flex h-10 items-center justify-between border-b border-[#F0EDF3] px-3 sm:px-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#F1A39A]" />
          <span className="h-2 w-2 rounded-full bg-[#E9CB88]" />
          <span className="h-2 w-2 rounded-full bg-[#9BCDAF]" />
        </div>

        <span className="text-[8px] text-[#AAA5B2]">
          SCOMS / Institution dashboard
        </span>

        <FiMoreHorizontal size={15} className="text-[#A8A2B0]" />
      </div>

      <div className="flex min-h-[235px]">
        <div className="hidden w-[105px] shrink-0 border-r border-[#F0EDF3] bg-[#FCFBFD] p-3 sm:block">
          <div className="mb-6 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#8966F3] text-white">
              <FiLayers size={12} />
            </div>
            <span className="text-[9px] font-bold text-[#393345]">SCOMS</span>
          </div>

          {["Overview", "Students", "Academics", "Reports"].map(
            (item, index) => (
              <div
                key={item}
                className={`mb-2 rounded-md px-2 py-2 text-[8px] ${
                  index === 0
                    ? "bg-[#F1ECFF] font-semibold text-[#8966F3]"
                    : "text-[#9893A1]"
                }`}
              >
                {item}
              </div>
            ),
          )}
        </div>

        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] text-[#A09BAA]">INSTITUTION</p>
              <h4 className="mt-1 text-xs font-semibold text-[#302B3C]">
                Management overview
              </h4>
            </div>

            <span className="rounded-md bg-[#F1ECFF] px-2 py-1 text-[8px] font-medium text-[#8966F3]">
              Dashboard
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#F0EDF3] p-2"
                >
                  <Icon
                    size={13}
                    className="mb-3"
                    style={{
                      color: ["#8966F3", "#2699D4", "#D9826E"][index],
                    }}
                  />

                  <p className="text-[8px] text-[#A09BAA]">{stat.label}</p>

                  <p className="mt-1 text-sm font-semibold text-[#393345]">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-[#F0EDF3] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-semibold text-[#5D5867]">
                Institutional modules
              </span>
              <FiGrid size={12} className="text-[#8966F3]" />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                "Student management",
                "Academic records",
                "Administration",
                "Reporting",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-2">
                  <span
                    className="h-5 w-5 rounded-md"
                    style={{
                      backgroundColor: [
                        "#F1ECFF",
                        "#EAF5FC",
                        "#FDF0EC",
                        "#EFF8F3",
                      ][index],
                    }}
                  />
                  <span className="text-[8px] text-[#777282]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg border border-[#E9E4F0] bg-white px-3 py-2 shadow-lg"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F1ECFF] text-[#8966F3]">
          <FiCheck size={13} />
        </span>
        <span className="text-[8px] font-semibold text-[#514B5D]">
          Adaptable to institutions
        </span>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------
   CREATORMOTION INTERFACE PREVIEW
------------------------------------------------------- */

function CreatorPreview({ reducedMotion }) {
  const tools = [
    { icon: FiGrid, label: "Templates" },
    { icon: FiType, label: "Text" },
    { icon: FiImage, label: "Media" },
    { icon: FiSettings, label: "Settings" },
  ];

  const templateColors = [
    "from-[#8D79C8] to-[#C8B8E8]",
    "from-[#E28D79] to-[#F4C4AC]",
    "from-[#4D91A9] to-[#A8CDD8]",
    "from-[#A477A1] to-[#D6B6D0]",
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E9E4F0] bg-white shadow-[0_20px_55px_rgba(50,35,80,0.08)]">
      {/* Editor header */}
      <div className="flex h-10 items-center justify-between border-b border-[#F0EDF3] px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF6B50] text-white shadow-sm">
            <FiPlay size={11} fill="currentColor" />
          </div>

          <div>
            <p className="text-[9px] font-bold tracking-tight text-[#302B3C]">
              CreatorMotion
            </p>
          </div>
        </div>

        <span className="text-[8px] text-[#AAA5B2]">Creative workspace</span>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-md border border-[#ECE8F0] px-2 py-1 text-[7px] text-[#9893A1] sm:inline">
            Untitled project
          </span>
          <span className="rounded-md bg-[#FF6B50] px-2.5 py-1.5 text-[8px] font-semibold text-white">
            Export
          </span>
        </div>
      </div>

      {/* Editor body - same overall height as SCOMS */}
      <div className="flex min-h-[235px]">
        {/* Left toolbar */}
        <div className="hidden w-[42px] shrink-0 flex-col items-center gap-2 border-r border-[#F0EDF3] bg-[#FCFBFD] py-4 sm:flex">
          {tools.map(({ icon: Icon, label }, index) => (
            <div
              key={label}
              title={label}
              className={`flex h-7 w-7 items-center justify-center rounded-md ${
                index === 0
                  ? "bg-[#FFF0EC] text-[#FF6B50]"
                  : "text-[#A5A0AD] hover:bg-[#F5F2F8]"
              }`}
            >
              <Icon size={13} />
            </div>
          ))}
        </div>

        {/* Canvas workspace */}
        <div className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden bg-[#FAF9FC] p-3">
          <div className="absolute left-3 top-3 text-[7px] font-medium tracking-wide text-[#AAA5B2]">
            CANVAS / 9:16
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[7px] text-[#AAA5B2]">
            <FiGrid size={9} />
            1080 × 1920
          </div>

          {/* Vertical design preview */}
          <motion.div
            animate={
              reducedMotion ? {} : { y: [0, -4, 0], rotate: [-1, 1, -1] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative aspect-[9/14] h-[185px] overflow-hidden rounded-md border border-white bg-gradient-to-br from-[#7462B2] via-[#A28BD2] to-[#EBA18F] p-3 shadow-[0_8px_24px_rgba(65,50,100,0.18)]"
          >
            <div className="absolute -right-8 top-8 h-24 w-24 rounded-full border border-white/25" />
            <div className="absolute -right-5 top-11 h-16 w-16 rounded-full border border-white/25" />
            <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#FFB8A0]/40 blur-xl" />

            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="text-[6px] font-bold tracking-[0.2em] text-white/80">
                  YOUR NEXT IDEA
                </p>
                <div className="mt-3 h-[2px] w-6 bg-white/70" />
              </div>

              <div>
                <h4 className="text-[19px] font-extrabold leading-[0.95] tracking-[-0.07em] text-white">
                  Make
                  <br />
                  it move.
                </h4>

                <div className="mt-3 h-[2px] w-9 bg-white/70" />

                <p className="mt-2 text-[6px] font-medium tracking-[0.12em] text-white/75">
                  CREATE WITHOUT LIMITS
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[6px] font-semibold tracking-widest text-white/75">
                  CREATORMOTION
                </span>
                <span className="h-4 w-4 rounded-full border border-white/60" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right properties panel */}
        <div className="hidden w-[112px] shrink-0 space-y-2 border-l border-[#F0EDF3] bg-white p-2 sm:block">
          {/* Templates */}
          <div className="rounded-lg border border-[#F0EDF3] p-2">
            <div className="flex items-center justify-between">
              <p className="text-[8px] font-semibold text-[#514B5D]">
                Templates
              </p>
              <FiGrid size={10} className="text-[#A8A2B0]" />
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {templateColors.map((color) => (
                <div
                  key={color}
                  className={`aspect-[3/4] rounded-sm bg-gradient-to-br ${color}`}
                />
              ))}
            </div>

            <p className="mt-2 text-[7px] text-[#A09BAA]">Browse designs</p>
          </div>

          {/* Properties */}
          <div className="rounded-lg border border-[#F0EDF3] p-2">
            <div className="flex items-center justify-between">
              <p className="text-[8px] font-semibold text-[#514B5D]">
                Properties
              </p>
              <FiSettings size={10} className="text-[#A8A2B0]" />
            </div>

            {["Typography", "Colours", "Animation"].map((item, index) => (
              <div key={item} className="mt-2">
                <p className="text-[7px] text-[#898695]">{item}</p>
                <div className="mt-1 h-1 rounded-full bg-[#F0EDF3]">
                  <div
                    className="h-full rounded-full bg-[#FF8B73]"
                    style={{
                      width: ["65%", "82%", "48%"][index],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="border-t border-[#F0EDF3] bg-white px-3 py-2.5 sm:px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <FiClock size={10} className="text-[#FF806B]" />
            <span className="text-[8px] font-semibold text-[#686273]">
              Animation timeline
            </span>
          </div>

          <span className="text-[7px] text-[#AAA5B2]">00:08 / 00:15</span>
        </div>

        <div className="relative mt-2 flex h-5 items-center gap-1 overflow-hidden rounded-md bg-[#F8F6FA] px-1">
          <div className="h-3 w-[32%] rounded-sm bg-[#A18BD1]" />
          <div className="h-3 w-[25%] rounded-sm bg-[#E7A18E]" />
          <div className="h-3 w-[30%] rounded-sm bg-[#85B6C5]" />

          <div className="absolute bottom-0 left-[55%] top-0 w-px bg-[#FF6B50]">
            <span className="absolute -top-0.5 -left-[3px] h-1.5 w-1.5 rounded-full bg-[#FF6B50]" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#F0EDF3] bg-[#FCFBFD] px-3 py-2.5 sm:px-4">
        <span className="text-[8px] text-[#A09BAA]">
          Create. Customize. Export.
        </span>

        <div className="flex items-center gap-1.5 text-[8px] font-medium text-[#E47B66]">
          <FiPlay size={10} />
          Preview animation
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   OWN PRODUCT CARD
------------------------------------------------------- */

function OwnProductCard({ product, index, reducedMotion }) {
  const isScoms = product.type === "erp";

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group overflow-hidden rounded-[24px] border border-[#EAE5ED] bg-white transition-shadow duration-500 hover:shadow-[0_22px_55px_rgba(40,30,70,0.07)]"
    >
      <div className="p-5 pb-4 sm:p-7 sm:pb-5">
        <div className="flex items-center justify-between">
          <Eyebrow>{product.category}</Eyebrow>

          <span className="font-mono text-[9px] text-[#B4AFBD]">
            / {product.number}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-[#292638]">
          {product.name}
        </h3>

        <p className="mt-2 min-h-[66px] max-w-md text-xs leading-6 text-[#858294]">
          {product.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#ECE8F0] bg-[#FCFBFD] px-2.5 py-1 text-[8px] font-medium text-[#817B8C]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative px-4 pb-4 sm:px-6 sm:pb-6">
        {isScoms ? (
          <ScomsPreview reducedMotion={reducedMotion} />
        ) : (
          <CreatorPreview reducedMotion={reducedMotion} />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#F0EDF3] px-5 py-4 sm:px-7">
        <span className="text-[9px] font-medium text-[#A09BAA]">
          BUILT AND OWNED BY US
        </span>

        <ProductLink href={product.url} />
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------
   CLIENT PROJECT VISUALS
------------------------------------------------------- */

function TodoMockPreview() {
  return (
    <div className="relative min-h-[190px] overflow-hidden rounded-xl border border-[#DCEBF3] bg-[#F6FBFE] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2699D4] text-white">
            <FiBookOpen size={13} />
          </div>

          <div>
            <p className="text-[9px] font-bold text-[#273D4C]">Todo Mock</p>
            <p className="text-[7px] text-[#92A5B1]">Learning dashboard</p>
          </div>
        </div>

        <span className="rounded-full bg-white px-2.5 py-1 text-[7px] font-semibold text-[#2699D4] shadow-sm">
          Student portal
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[1.1fr_0.9fr] gap-3">
        <div className="rounded-lg border border-[#E6F0F5] bg-white p-3">
          <p className="text-[8px] text-[#91A2AE]">YOUR PREPARATION</p>

          <p className="mt-1 text-sm font-bold tracking-tight text-[#263B4B]">
            Keep moving forward.
          </p>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-2xl font-bold text-[#2699D4]">75%</span>
            <span className="mb-1 text-[7px] text-[#91A2AE]">Progress</span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EAF2F6]">
            <div className="h-full w-3/4 rounded-full bg-[#2699D4]" />
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[7px] text-[#7E929F]">
            <FiCheck size={10} className="text-[#2699D4]" />
            Your learning journey, organised
          </div>
        </div>

        <div className="space-y-2">
          <div className="rounded-lg border border-[#E6F0F5] bg-white p-3">
            <div className="flex items-center justify-between">
              <FiBookOpen size={12} className="text-[#2699D4]" />
              <span className="text-[7px] text-[#A1B0B9]">Tests</span>
            </div>

            <p className="mt-2 text-lg font-bold text-[#263B4B]">12</p>
            <p className="text-[7px] text-[#91A2AE]">Completed</p>
          </div>

          <div className="rounded-lg border border-[#E6F0F5] bg-white p-3">
            <div className="flex items-center justify-between">
              <FiBarChart2 size={12} className="text-[#2699D4]" />
              <span className="text-[7px] text-[#A1B0B9]">Results</span>
            </div>

            <p className="mt-2 text-lg font-bold text-[#263B4B]">86%</p>
            <p className="text-[7px] text-[#91A2AE]">Average score</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-[#D8EFFB]/60 blur-2xl" />
    </div>
  );
}

function ClassicTyrePreview() {
  return (
    <div className="relative min-h-[190px] overflow-hidden rounded-xl border border-[#292A2D] bg-[#17191B] p-4 sm:p-5">
      <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[22px] border-white/[0.025]" />
      <div className="absolute -right-5 -top-9 h-48 w-48 rounded-full border border-white/[0.07]" />

      <div className="relative flex h-full min-h-[150px] flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D9826E]/30 bg-[#D9826E]/10 text-[#E99A84]">
              <FiActivity size={13} />
            </div>

            <div>
              <p className="text-[9px] font-bold tracking-wide text-white">
                CLASSIC
              </p>
              <p className="text-[7px] tracking-[0.16em] text-white/40">
                TYRE RETREADING
              </p>
            </div>
          </div>

          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[7px] text-white/50">
            Business website
          </span>
        </div>

        <div className="relative z-10 mt-5 max-w-[230px]">
          <p className="text-[8px] font-semibold tracking-[0.2em] text-[#E99A84]">
            BUILT FOR THE ROAD AHEAD
          </p>

          <h4 className="mt-2 text-2xl font-bold leading-[1.05] tracking-[-0.055em] text-white sm:text-3xl">
            Keep your
            <br />
            business moving.
          </h4>

          <p className="mt-2 max-w-[190px] text-[8px] leading-4 text-white/45">
            A digital presence designed around a specialist retreading business.
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#D9826E] px-3 py-2 text-[8px] font-semibold text-white">
            Explore services
            <FiArrowRight size={11} />
          </div>
        </div>

        <div className="absolute bottom-1 right-2 flex h-24 w-24 items-center justify-center rounded-full border-[9px] border-[#333638] shadow-[0_0_0_5px_rgba(255,255,255,0.04)] sm:right-8 sm:h-28 sm:w-28">
          <div className="flex h-full w-full items-center justify-center rounded-full border border-white/10">
            <div className="h-12 w-12 rounded-full border-[5px] border-[#55595B] sm:h-14 sm:w-14" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   CLIENT PROJECT CARD
------------------------------------------------------- */

function ClientProjectCard({ project, index, reducedMotion }) {
  const Icon = project.icon;
  const isTodoMock = project.type === "education";

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion ? 0 : index * 0.12,
      }}
      whileHover={reducedMotion ? {} : { y: -5 }}
      className="group overflow-hidden rounded-[22px] border border-[#EAE5ED] bg-white transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(40,30,70,0.07)]"
    >
      {/* Project visual */}
      <div className="p-3 pb-0 sm:p-4 sm:pb-0">
        {isTodoMock ? <TodoMockPreview /> : <ClassicTyrePreview />}
      </div>

      {/* Project information */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: project.tint,
                color: project.color,
              }}
            >
              <Icon size={15} />
            </span>

            <span className="text-[9px] font-bold tracking-[0.14em] text-[#A09BAA]">
              {project.category}
            </span>
          </div>

          <span className="font-mono text-[9px] text-[#B4AFBD]">
            0{index + 1}
          </span>
        </div>

        <h4 className="mt-4 text-lg font-semibold tracking-[-0.04em] text-[#292638]">
          {project.name}
        </h4>

        <p className="mt-2 min-h-[48px] max-w-lg text-[11px] leading-6 text-[#898695]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#F8F6FA] px-2.5 py-1.5 text-[8px] font-medium text-[#858091]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#F0EDF3] pt-4">
          <span className="text-[9px] font-medium text-[#A09BAA]">
            CLIENT PROJECT
          </span>

          <ProductLink href={project.url} children="View project" />
        </div>
      </div>
    </motion.article>
  );
}

/* -------------------------------------------------------
   MAIN SECTION
------------------------------------------------------- */

export default function FeaturedProducts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="products"
      ref={ref}
      className="relative overflow-hidden bg-[#FCFAF8] px-5 py-24 sm:px-8 lg:px-16 lg:py-12"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#EEE8FF]/50 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#EAF5FC]/50 blur-[110px]" />

      {/* Shared 1280px content width */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <Eyebrow>WHAT WE'RE CREATING</Eyebrow>

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl font-[var(--font-manrope)] text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-[#191928] sm:text-4xl lg:text-[43px]">
                Our ideas.
                <span className="text-[#8D78C8]"> Our products.</span>
              </h2>

              <p className="mt-4 max-w-xl text-xs leading-7 text-[#858294] sm:text-sm">
                We build products of our own and create digital solutions that
                help businesses and organisations move forward.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-medium text-[#898695]">
              <FiBox size={15} className="text-[#8966F3]" />
              <span>Created with purpose. Built to evolve.</span>
            </div>
          </div>
        </motion.div>

        {/* Our products */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Eyebrow>01 / OUR PRODUCTS</Eyebrow>

            <h3 className="mt-2 text-lg font-semibold tracking-[-0.04em] text-[#292638]">
              Built by us, owned by us.
            </h3>
          </div>

          <span className="hidden text-[9px] text-[#A09BAA] sm:block">
            Independent products
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {ownProducts.map((product, index) => (
            <OwnProductCard
              key={product.name}
              product={product}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Selected client work */}
        <div className="mb-6 mt-16 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Eyebrow color="#2699D4">02 / SELECTED CLIENT WORK</Eyebrow>

            <h3 className="mt-2 text-xl font-semibold tracking-[-0.045em] text-[#292638] sm:text-2xl">
              Solutions made for others.
            </h3>

            <p className="mt-2 max-w-lg text-xs leading-6 text-[#898695]">
              A look at some of the digital projects we've developed around our
              clients' needs.
            </p>
          </div>

          <span className="text-[9px] font-medium text-[#A09BAA]">
            Client collaborations
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {clientProjects.map((project, index) => (
            <ClientProjectCard
              key={project.name}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Footer */}
        {/* <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-12 flex flex-col items-center justify-center gap-2 border-t border-[#EAE5ED] pt-7 text-center sm:flex-row sm:gap-3"
        >
          <FiZap size={13} className="text-[#8966F3]" />

          <p className="text-[10px] font-medium tracking-wide text-[#9995A3]">
            From our own ideas to solutions built around yours.
          </p>
        </motion.div> */}
      </div>
    </section>
  );
}

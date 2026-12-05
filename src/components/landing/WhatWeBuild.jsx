"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiLayers,
  FiGitBranch,
  FiZap,
  FiSettings,
  FiBox,
  FiCommand,
  FiGlobe,
  FiMonitor,
  FiSmartphone,
  FiCheck,
  FiCpu,
  FiWorkflow,
  FiArrowDown,
} from "react-icons/fi";

/* -------------------------------------------------------
   DATA
------------------------------------------------------- */

const services = [
  {
    number: "01",
    title: "Custom software",
    eyebrow: "SOFTWARE ENGINEERING",
    description:
      "Software shaped around the way your business actually works. We turn specific requirements into practical, scalable digital solutions.",
    color: "#8966F3",
    light: "#F1ECFF",
    icon: FiCode,
    features: [
      "Business applications",
      "Web platforms",
      "Custom digital tools",
    ],
  },
  {
    number: "02",
    title: "Custom ERP systems",
    eyebrow: "CONNECTED OPERATIONS",
    description:
      "Bring your business operations together. Build connected systems that help manage processes, information and everyday workflows.",
    color: "#2699D4",
    light: "#EAF6FC",
    icon: FiLayers,
    features: [
      "Centralized operations",
      "Process management",
      "Business data systems",
    ],
  },
  {
    number: "03",
    title: "Automation",
    eyebrow: "SMARTER WORKFLOWS",
    description:
      "Reduce repetitive work and connect the tools your business uses. Let systems handle routine processes while people focus on meaningful work.",
    color: "#E58B78",
    light: "#FCEEE9",
    icon: FiZap,
    features: [
      "Workflow automation",
      "System integrations",
      "Process optimization",
    ],
  },
];

/* -------------------------------------------------------
   REVEAL
------------------------------------------------------- */

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
  });
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: reducedMotion ? 0 : 0.75,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------
   CONNECTED ECOSYSTEM VISUAL
------------------------------------------------------- */

function EcosystemVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotion();

  const nodes = [
    {
      number: "01",
      name: "Custom software",
      detail: "Digital experiences built around the way your business works.",
      icon: FiCode,
      color: "#8966F3",
      tint: "#F2EEFF",
      tags: ["Web applications", "Mobile apps"],
    },
    {
      number: "02",
      name: "Custom ERP systems",
      detail: "Connected systems that bring your business operations together.",
      icon: FiDatabase,
      color: "#2699D4",
      tint: "#EAF5FC",
      tags: ["Business operations", "Data management"],
    },
    {
      number: "03",
      name: "Automation",
      detail:
        "Intelligent workflows that reduce repetitive work and save time.",
      icon: FiZap,
      color: "#D9826E",
      tint: "#FDF0EC",
      tags: ["Workflow automation", "Integrations"],
    },
  ];

  const products = [
    { icon: FiBox, label: "Independent products" },
    { icon: FiCommand, label: "Our own ideas" },
    { icon: FiCpu, label: "Built for what's next" },
  ];

  return (
    <div
      ref={ref}
      className="relative isolate overflow-hidden rounded-[28px] border border-[#EAE6EF] bg-[#FDFCFE] px-5 py-8 sm:px-8 sm:py-10 lg:px-10"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#EEE8FF]/70 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-48 -left-24 -z-10 h-[380px] w-[380px] rounded-full bg-[#EAF5FC]/80 blur-[110px]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(#554477 0.7px, transparent 0.7px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Header */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65 }}
        className="relative z-10 mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8966F3] opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8966F3]" />
            </span>

            <p className="text-[10px] font-bold tracking-[0.2em] text-[#8966F3]">
              ONE CONNECTED ECOSYSTEM
            </p>
          </div>

          <h3 className="mt-3 max-w-xl font-[var(--font-manrope)] text-2xl font-semibold leading-tight tracking-[-0.045em] text-[#191928] sm:text-3xl">
            Different capabilities.
            <span className="text-[#8D78C8]"> One direction.</span>
          </h3>

          <p className="mt-3 max-w-lg text-xs leading-6 text-[#858294] sm:text-sm">
            From building custom business systems to creating our own products,
            we bring technology together to make meaningful things happen.
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-[#EAE5F0] bg-white/80 px-3 py-2 sm:flex">
          <FiGitBranch size={14} className="text-[#8966F3]" />
          <span className="text-[10px] font-medium text-[#777485]">
            Connected by design
          </span>
        </div>
      </motion.div>

      {/* Capability cards */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {nodes.map((node, index) => {
          const Icon = node.icon;

          return (
            <motion.div
              key={node.number}
              initial={
                reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
              }
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.12 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                reducedMotion ? {} : { y: -5, transition: { duration: 0.25 } }
              }
              className="group relative min-w-0 overflow-hidden rounded-2xl border border-[#EAE6EF] bg-white/90 p-5 shadow-[0_5px_24px_rgba(40,30,70,0.025)] transition-shadow duration-300 hover:shadow-[0_16px_35px_rgba(40,30,70,0.07)] sm:p-5"
            >
              {/* Top accent */}
              <div
                className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: node.color }}
              />

              <div className="flex items-start justify-between">
                <motion.div
                  animate={reducedMotion ? {} : { y: [0, -3, 0] }}
                  transition={{
                    duration: 3.5 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: node.tint,
                    color: node.color,
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </motion.div>

                <span className="font-mono text-[10px] tracking-wider text-[#C3BFCC]">
                  / {node.number}
                </span>
              </div>

              <h4 className="mt-5 text-sm font-semibold tracking-[-0.025em] text-[#292638] sm:text-base">
                {node.name}
              </h4>

              <p className="mt-2 min-h-[42px] text-[11px] leading-[1.8] text-[#898695] sm:text-xs">
                {node.detail}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {node.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#F0EDF3] bg-[#FAF9FC] px-2 py-1 text-[9px] font-medium text-[#858294]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#F1EEF3] pt-3">
                <span className="text-[9px] font-medium tracking-wide text-[#AAA6B2]">
                  CORE CAPABILITY
                </span>

                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: node.color }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Connection architecture */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center py-7">
        <div className="relative h-12 w-full">
          {/* Horizontal connection line */}
          <svg
            viewBox="0 0 600 48"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              d="M100 0 V15 Q100 25 115 25 H300 M300 0 V25 M500 0 V15 Q500 25 485 25 H300 V48"
              fill="none"
              stroke="#E4DDED"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <motion.path
              d="M100 0 V15 Q100 25 115 25 H300 M300 0 V25 M500 0 V15 Q500 25 485 25 H300 V48"
              fill="none"
              stroke="#A38BD7"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                inView
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: reducedMotion ? 0 : 1.4,
                delay: reducedMotion ? 0 : 0.65,
                ease: "easeInOut",
              }}
            />

            {!reducedMotion && (
              <motion.circle
                r="3"
                fill="#8966F3"
                initial={{ opacity: 0 }}
                animate={
                  inView
                    ? {
                        opacity: [0, 1, 1, 0],
                        cx: [100, 300, 500, 300],
                        cy: [0, 25, 0, 48],
                      }
                    : {}
                }
                transition={{
                  duration: 2.8,
                  delay: 1.6,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: "easeInOut",
                }}
              />
            )}
          </svg>

          {/* Center junction */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{
              delay: reducedMotion ? 0 : 1.2,
              type: "spring",
              stiffness: 220,
              damping: 18,
            }}
            className="absolute bottom-[5px] left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#E6DDF2] bg-white shadow-[0_3px_12px_rgba(80,60,120,0.08)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#8966F3]" />
          </motion.div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: reducedMotion ? 0 : 1.15 }}
          className="flex items-center gap-2 rounded-full border border-[#EAE5F0] bg-white px-3 py-1.5"
        >
          <FiGitBranch size={12} className="text-[#8966F3]" />
          <span className="text-[9px] font-semibold tracking-[0.12em] text-[#898394]">
            ONE CONNECTED FOUNDATION
          </span>
        </motion.div>
      </div>

      {/* Own products panel */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{
          duration: reducedMotion ? 0 : 0.75,
          delay: reducedMotion ? 0 : 1.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 overflow-hidden rounded-2xl border border-[#E4DCF2] bg-gradient-to-br from-[#F5F1FF] via-white to-[#FDF5F1] p-5 sm:p-6"
      >
        <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#E9DFFF]/50 blur-[75px]" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white bg-white text-[#8966F3] shadow-[0_4px_16px_rgba(60,40,100,0.06)]">
            <FiBox size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[9px] font-bold tracking-[0.17em] text-[#8966F3]">
                BUILT AND OWNED BY US
              </p>
              <span className="rounded-full border border-[#E8DFF5] bg-white/70 px-2 py-0.5 text-[8px] font-medium text-[#9687B2]">
                OUR VENTURES
              </span>
            </div>

            <h4 className="mt-2 text-lg font-semibold tracking-[-0.04em] text-[#292638] sm:text-xl">
              Our own products.
              <span className="text-[#8D78C8]"> Our own vision.</span>
            </h4>

            <p className="mt-2 max-w-lg text-[11px] leading-6 text-[#858294] sm:text-xs">
              Beyond client solutions, we turn independent ideas into products
              designed to solve problems and create new possibilities.
            </p>
          </div>

          <div className="hidden h-12 w-px bg-[#EAE3F0] sm:block" />

          <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className="text-[9px] font-medium tracking-wide text-[#A09CAB]">
              IDEAS TO PRODUCTS
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7DDF2] bg-white text-[#8966F3]">
              <FiArrowUpRight size={17} />
            </div>
          </div>
        </div>

        {/* Product characteristics */}
        <div className="relative mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#EDE6F2] pt-4">
          {products.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-center gap-2">
                <Icon size={13} className="text-[#9A86C9]" />
                <span className="text-[9px] font-medium text-[#858294]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: reducedMotion ? 0 : 1.55 }}
        className="relative z-10 mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3"
      >
        <span className="h-px w-8 bg-[#DDD5E8]" />
        <p className="text-center text-[10px] font-medium tracking-wide text-[#9995A3]">
          We build for businesses. We build for the future.
        </p>
        <span className="h-px w-8 bg-[#DDD5E8]" />
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------
   SERVICE VISUALS
------------------------------------------------------- */

function SoftwareVisual() {
  return (
    <div className="relative flex h-[215px] items-center justify-center overflow-hidden rounded-2xl bg-[#F5F1FF]">
      <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#DCD0FF] opacity-70 blur-[45px]" />

      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -3 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-[78%] max-w-[340px] overflow-hidden rounded-xl border border-white bg-white shadow-[0_18px_45px_rgba(71,48,125,0.13)]"
      >
        <div className="flex h-8 items-center gap-1.5 border-b border-[#F0EDF4] px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F0A99C]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#EBCB82]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#A7D8B8]" />
          <div className="ml-3 h-3 flex-1 rounded bg-[#F4F1F7]" />
        </div>

        <div className="flex min-h-[155px]">
          <div className="hidden w-12 border-r border-[#F0EDF4] bg-[#FBFAFC] p-2 sm:block">
            <div className="mb-4 h-5 w-5 rounded-md bg-[#8966F3]" />
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="mb-3 h-1.5 rounded-full bg-[#E9E4F0]"
              />
            ))}
          </div>

          <div className="min-w-0 flex-1 p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-2 w-16 rounded bg-[#343044]" />
                <div className="mt-2 h-1.5 w-24 rounded bg-[#E8E4EC]" />
              </div>
              <div className="h-6 w-6 rounded-full bg-[#F0EAFF]" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item, index) => (
                <div
                  key={item}
                  className="rounded-md border border-[#F0EDF4] p-2"
                >
                  <div className="h-1 w-7 rounded bg-[#DCD6E5]" />
                  <div
                    className="mt-2 h-3 w-8 rounded"
                    style={{
                      backgroundColor:
                        index === 0
                          ? "#8966F3"
                          : index === 1
                            ? "#2699D4"
                            : "#E58B78",
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 flex h-12 items-end gap-2 rounded-md border border-[#F0EDF4] px-2 pt-2">
              {[35, 65, 45, 90, 55, 80, 62, 100, 70].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.05 }}
                  className={`flex-1 rounded-t-sm ${
                    index === 7 ? "bg-[#8966F3]" : "bg-[#E5DDF8]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-white text-[#8966F3] shadow-md">
        <FiCode size={18} />
      </div>
    </div>
  );
}

function ERPVisual() {
  const modules = [
    { name: "Finance", icon: FiDatabase, color: "#2699D4" },
    { name: "Inventory", icon: FiBox, color: "#8966F3" },
    { name: "Operations", icon: FiSettings, color: "#E58B78" },
    { name: "Reports", icon: FiMonitor, color: "#2699D4" },
  ];

  return (
    <div className="relative flex h-[215px] items-center justify-center overflow-hidden rounded-2xl bg-[#EDF7FC] p-5">
      <div className="absolute -left-10 -bottom-20 h-44 w-44 rounded-full bg-[#CBE9F8] blur-[45px]" />

      <div className="relative w-full max-w-[340px]">
        <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-xl border border-white bg-white px-4 py-2 shadow-sm">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E8F5FC] text-[#2699D4]">
            <FiLayers size={15} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#292638]">
              Business core
            </p>
            <p className="text-[8px] text-[#9993A3]">Centralized system</p>
          </div>
        </div>

        <div className="mx-auto h-4 w-px bg-[#2699D4]/50" />

        <div className="grid grid-cols-2 gap-2.5">
          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.div
                key={module.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="flex items-center gap-2 rounded-xl border border-white bg-white/90 p-3 shadow-sm"
              >
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${module.color}15`,
                    color: module.color,
                  }}
                >
                  <Icon size={15} />
                </div>
                <span className="text-[10px] font-semibold text-[#494457]">
                  {module.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AutomationVisual() {
  const workflow = [
    { title: "New request", icon: FiGlobe, color: "#8966F3" },
    { title: "Process data", icon: FiDatabase, color: "#2699D4" },
    { title: "Take action", icon: FiZap, color: "#E58B78" },
  ];

  return (
    <div className="relative flex h-[215px] items-center justify-center overflow-hidden rounded-2xl bg-[#FDF1ED] p-4">
      <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-[#F7D8CE] blur-[45px]" />

      <div className="relative flex w-full max-w-[390px] flex-col items-center gap-2">
        {workflow.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex w-full flex-col items-center">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.55 }}
                className="flex w-[75%] items-center gap-3 rounded-xl border border-white bg-white/90 px-4 py-2.5 shadow-sm"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${item.color}15`,
                    color: item.color,
                  }}
                >
                  <Icon size={16} />
                </div>

                <span className="flex-1 text-[10px] font-semibold text-[#494457]">
                  {item.title}
                </span>

                <FiCheck size={14} className="text-[#72B79A]" />
              </motion.div>

              {index !== workflow.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: 12 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.2 }}
                  className="w-px bg-[#E58B78]/60"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white bg-white/80 px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#72B79A]" />
        <span className="text-[8px] font-semibold text-[#777789]">
          Workflow completed
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   SERVICE CARD
------------------------------------------------------- */

function ServiceCard({ service, index, Visual }) {
  const Icon = service.icon;

  return (
    <Reveal delay={index * 0.12}>
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
        className="group h-full overflow-hidden rounded-[25px] border border-[#EAE5ED] bg-white p-4 shadow-[0_12px_40px_rgba(43,31,73,0.025)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(43,31,73,0.07)] sm:p-5"
      >
        <Visual />

        <div className="px-2 pb-2 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: service.light,
                color: service.color,
              }}
            >
              <Icon size={19} />
            </div>

            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#B0AAB8]">
              {service.number}
            </span>
          </div>

          <p
            className="text-[9px] font-bold tracking-[0.16em]"
            style={{ color: service.color }}
          >
            {service.eyebrow}
          </p>

          <h3 className="mt-2 font-[var(--font-manrope)] text-xl font-semibold tracking-[-0.045em] text-[#191928] sm:text-2xl">
            {service.title}
          </h3>

          <p className="mt-3 min-h-[76px] text-[12px] leading-[1.9] text-[#858294] sm:text-[13px]">
            {service.description}
          </p>

          <div className="mt-5 space-y-2.5 border-t border-[#F0EDF3] pt-5">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2.5">
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: service.light,
                    color: service.color,
                  }}
                >
                  <FiCheck size={10} />
                </span>

                <span className="text-[11px] font-medium text-[#656174]">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

/* -------------------------------------------------------
   OWN PRODUCTS PANEL
------------------------------------------------------- */

/* -------------------------------------------------------
   MAIN SECTION
------------------------------------------------------- */

export default function WhatWeBuild() {
  return (
    <section
      id="what-we-build"
      className="relative overflow-hidden bg-[#FCFAF8] px-5 py-24 sm:px-8 lg:px-16 lg:py-12"
    >
      <div className="relative mx-auto max-w-[1280px]">
        {/* Section introduction */}
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
            <div className="max-w-[780px]">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#8966F3]" />
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#777789]">
                  03 / WHAT WE BUILD
                </p>
              </div>

              <h2 className="font-[var(--font-manrope)] text-[clamp(2.7rem,6vw,5.5rem)] font-semibold leading-[1.04] tracking-[-0.07em] text-[#191928]">
                We turn complex ideas into
                <span className="bg-gradient-to-r from-[#8966F3] via-[#A17BE9] to-[#E58B78] bg-clip-text text-transparent">
                  {" "}
                  working technology.
                </span>
              </h2>
            </div>

            <p className="max-w-[340px] text-sm leading-[1.9] text-[#858294] lg:pb-2">
              We create technology around real needs — building custom systems,
              connecting operations and developing products of our own.
            </p>
          </div>
        </Reveal>

        {/* Visual ecosystem */}
        <Reveal delay={0.1}>
          <EcosystemVisual />
        </Reveal>

        {/* Services introduction */}
        <Reveal delay={0.1}>
          <div className="mb-7 mt-20 flex flex-col justify-between gap-3 sm:mt-24 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#8966F3]">
                BUILT AROUND YOUR NEEDS
              </p>

              <h3 className="mt-3 font-[var(--font-manrope)] text-3xl font-semibold tracking-[-0.05em] text-[#191928] sm:text-4xl">
                What we do for businesses.
              </h3>
            </div>

            <p className="max-w-[340px] text-sm leading-[1.8] text-[#858294]">
              Practical technology, thoughtfully engineered for the way you
              work.
            </p>
          </div>
        </Reveal>

        {/* Service cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            service={services[0]}
            index={0}
            Visual={SoftwareVisual}
          />

          <ServiceCard service={services[1]} index={1} Visual={ERPVisual} />

          <ServiceCard
            service={services[2]}
            index={2}
            Visual={AutomationVisual}
          />
        </div>

        {/* Own products */}
        {/* <OwnProductsPanel /> */}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  FiSearch,
  FiPenTool,
  FiCode,
  FiSend,
  FiArrowUpRight,
} from "react-icons/fi";

const steps = [
  {
    number: "01",
    title: "Discover",
    sub: "Understand challenges, explore opportunities and identify what truly matters.",
    color: "#8966F3",
    x: 100,
    y: 112,
    Icon: FiSearch,
  },
  {
    number: "02",
    title: "Design",
    sub: "Turn ideas into thoughtful experiences and practical solutions.",
    color: "#2699D4",
    x: 300,
    y: 66,
    Icon: FiPenTool,
  },
  {
    number: "03",
    title: "Build",
    sub: "Engineer reliable products with the right technology and architecture.",
    color: "#2699D4",
    x: 490,
    y: 112,
    Icon: FiCode,
  },
  {
    number: "04",
    title: "Deliver",
    sub: "Launch, improve and create meaningful outcomes that move businesses forward.",
    color: "#E58B78",
    x: 680,
    y: 66,
    Icon: FiSend,
  },
];

const journeyPath =
  "M100 112 C175 112 230 66 300 66 S420 112 490 112 S620 66 680 66";

export default function JourneyTimeline() {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  const reducedMotion = useReducedMotion();

  return (
    <div
      ref={sectionRef}
      className="relative overflow-hidden rounded-[28px] border border-[#EEE9F1] bg-white p-5 shadow-[0_12px_50px_rgba(43,32,75,0.045)] sm:p-8"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#EDE7FF]/50 blur-[80px]" />

      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E8F5FC]/60 blur-[80px]" />

      {/* Heading */}
      <div className="relative z-10 mb-7 flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8966F3]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#8966F3]">
              Our approach
            </span>
          </div>

          <h3 className="text-[22px] font-semibold tracking-[-0.8px] text-[#191928] sm:text-[26px]">
            From idea to impact.
          </h3>

          <p className="mt-1.5 max-w-[420px] text-[12px] leading-relaxed text-[#858294] sm:text-[13px]">
            A thoughtful process that transforms challenges into meaningful
            technology.
          </p>
        </div>

        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#EEE9F3] bg-white sm:flex">
          <FiArrowUpRight size={18} className="text-[#8966F3]" />
        </div>
      </div>

      {/* Timeline */}
      <div className="relative z-10 mx-auto mt-5 w-full max-w-[790px]">
        <svg
          viewBox="0 0 790 190"
          className="relative z-10 w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="journeyGradient"
              x1="100"
              y1="112"
              x2="680"
              y2="66"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#8966F3" />
              <stop offset=".5" stopColor="#2699D4" />
              <stop offset="1" stopColor="#E58B78" />
            </linearGradient>

            <filter
              id="nodeGlow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* Decorative dotted path */}
          <motion.path
            d={journeyPath}
            stroke="#E9E3ED"
            strokeWidth="2"
            strokeDasharray="5 8"
            initial={{ pathLength: 0 }}
            animate={{
              pathLength: isInView ? 1 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.8,
              ease: "easeInOut",
            }}
          />

          {/* Animated gradient path */}
          <motion.path
            d={journeyPath}
            stroke="url(#journeyGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{
              pathLength: isInView ? 1 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 2.4,
              delay: reducedMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          {/* Moving light along the path */}
          {!reducedMotion && (
            <motion.circle
              r="5"
              fill="white"
              stroke="#8966F3"
              strokeWidth="2"
              initial={{
                opacity: 0,
                offsetDistance: "0%",
              }}
              animate={
                isInView
                  ? {
                      opacity: [0, 1, 1, 0],
                      offsetDistance: ["0%", "100%"],
                    }
                  : {
                      opacity: 0,
                    }
              }
              transition={{
                duration: 3,
                delay: 2.4,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "linear",
              }}
              style={{
                offsetPath: `path("${journeyPath}")`,
              }}
            />
          )}

          {/* Milestone nodes */}
          {steps.map((step, index) => {
            const Icon = step.Icon;

            return (
              <g key={step.title}>
                {/* Outer glow */}
                <motion.circle
                  cx={step.x}
                  cy={step.y}
                  r="23"
                  fill={step.color}
                  filter="url(#nodeGlow)"
                  initial={{
                    opacity: 0,
                    scale: 0.5,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 0.25,
                          scale: 1,
                        }
                      : {
                          opacity: 0,
                          scale: 0.5,
                        }
                  }
                  transition={{
                    delay: reducedMotion ? 0 : 0.5 + index * 0.4,
                    duration: reducedMotion ? 0 : 0.7,
                  }}
                  style={{
                    transformOrigin: `${step.x}px ${step.y}px`,
                  }}
                />

                {/* Main node */}
                <motion.circle
                  cx={step.x}
                  cy={step.y}
                  r="18"
                  fill="white"
                  stroke={step.color}
                  strokeWidth="1.7"
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          scale: 1,
                        }
                      : {
                          opacity: 0,
                          scale: 0,
                        }
                  }
                  transition={{
                    delay: reducedMotion ? 0 : 0.55 + index * 0.4,
                    type: reducedMotion ? "tween" : "spring",
                    stiffness: 180,
                    damping: 15,
                  }}
                  style={{
                    transformOrigin: `${step.x}px ${step.y}px`,
                  }}
                />

                {/* Icon */}
                <foreignObject
                  x={step.x - 9}
                  y={step.y - 9}
                  width="18"
                  height="18"
                  className="pointer-events-none"
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.4,
                      rotate: -25,
                    }}
                    animate={
                      isInView
                        ? {
                            opacity: 1,
                            scale: 1,
                            rotate: 0,
                          }
                        : {
                            opacity: 0,
                            scale: 0.4,
                            rotate: -25,
                          }
                    }
                    transition={{
                      delay: reducedMotion ? 0 : 0.7 + index * 0.4,
                      duration: reducedMotion ? 0 : 0.5,
                    }}
                    className="flex h-[18px] w-[18px] items-center justify-center"
                  >
                    <Icon size={16} color={step.color} strokeWidth={2.2} />
                  </motion.div>
                </foreignObject>

                {/* Step title */}
                <motion.text
                  x={step.x}
                  y={step.y + 39}
                  textAnchor="middle"
                  fill="#252238"
                  fontSize="12"
                  fontWeight="600"
                  initial={{
                    opacity: 0,
                    y: 5,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          y: 0,
                        }
                      : {
                          opacity: 0,
                          y: 5,
                        }
                  }
                  transition={{
                    delay: reducedMotion ? 0 : 0.8 + index * 0.35,
                    duration: reducedMotion ? 0 : 0.45,
                  }}
                >
                  {step.title}
                </motion.text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Story cards */}
      <div className="relative z-10 mt-3 grid grid-cols-2 gap-3 border-t border-[#EEE9F1] pt-5 sm:grid-cols-4 sm:gap-4">
        {steps.map((step, index) => {
          const Icon = step.Icon;

          return (
            <motion.div
              key={step.title}
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                    }
                  : {
                      opacity: 0,
                      y: 12,
                    }
              }
              transition={{
                delay: reducedMotion ? 0 : 1.1 + index * 0.25,
                duration: reducedMotion ? 0 : 0.5,
              }}
              className="group rounded-2xl p-3 transition-colors duration-300 hover:bg-[#FAF9FC] sm:p-3.5"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${step.color}14`,
                  }}
                >
                  <Icon size={15} color={step.color} strokeWidth={2} />
                </div>

                <span className="text-[10px] font-bold tracking-[1px] text-[#AAA5B4]">
                  {step.number}
                </span>
              </div>

              <h4 className="text-[12px] font-semibold text-[#29263A] sm:text-[13px]">
                {step.title}
              </h4>

              <p className="mt-1.5 text-[10px] leading-[1.7] text-[#858294] sm:text-[11px]">
                {step.sub}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom note */}
      <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#EEE9F1] pt-4">
        <p className="text-[10px] text-[#9290A0] sm:text-[11px]">
          Thoughtful at every step. Meaningful at every outcome.
        </p>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8966F3]" />

          <span className="text-[9px] font-semibold uppercase tracking-[1.2px] text-[#777789]">
            Our process
          </span>
        </div>
      </div>
    </div>
  );
}

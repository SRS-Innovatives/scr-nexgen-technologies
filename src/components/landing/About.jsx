"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";

import {
  FiArrowUpRight,
  FiAperture,
  FiLayers,
  FiTarget,
  FiZap,
  FiCode,
  FiTrendingUp,
} from "react-icons/fi";
import JourneyTimeline from "./JourneyTimeline";

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding the problem, the people behind it and the opportunity to make things better.",
    icon: FiTarget,
    color: "#8966F3",
    bg: "#F0EAFF",
  },
  {
    number: "02",
    title: "Create",
    description:
      "We transform thoughtful ideas into software products and digital experiences built around real needs.",
    icon: FiLayers,
    color: "#2699D4",
    bg: "#E8F5FC",
  },
  {
    number: "03",
    title: "Evolve",
    description:
      "We experiment, learn and continuously improve the way technology works for people and businesses.",
    icon: FiTrendingUp,
    color: "#E58B78",
    bg: "#FCEEE9",
  },
];

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: reducedMotion ? 0 : 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedJourney() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });
  const reducedMotion = useReducedMotion();

  const steps = [
    {
      x: 110,
      y: 112,
      title: "Problem",
      sub: "Find the opportunity",
      color: "#8966F3",
    },
    {
      x: 300,
      y: 66,
      title: "Idea",
      sub: "Imagine what's possible",
      color: "#2699D4",
    },
    {
      x: 490,
      y: 112,
      title: "Product",
      sub: "Build something useful",
      color: "#E58B78",
    },
    {
      x: 680,
      y: 66,
      title: "Impact",
      sub: "Make a difference",
      color: "#8966F3",
    },
  ];

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden rounded-[28px] border border-[#E9E3ED] bg-white/70 p-5 sm:p-8"
    >
      <div className="absolute inset-0 opacity-50">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#EDE5FF] blur-[85px]" />
        <div className="absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-[#FCE8E2] blur-[80px]" />
      </div>

      <div className="relative z-10 mb-6 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#8966F3]">
            OUR WAY OF THINKING
          </p>
          <h3 className="mt-2 font-[var(--font-manrope)] text-xl font-semibold text-[#191928] sm:text-2xl">
            From a problem to a possibility.
          </h3>
        </div>

        <div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#F0EAFF] text-[#8966F3] sm:flex">
          <FiAperture size={21} />
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox="0 0 790 220"
          className="relative z-10 w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="journeyGradient"
              x1="100"
              y1="110"
              x2="700"
              y2="70"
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

          {/* Decorative orbit */}
          <motion.path
            d="M110 112 C175 112 230 66 300 66 S420 112 490 112 S620 66 680 66"
            stroke="#E9E3ED"
            strokeWidth="2"
            strokeDasharray="5 8"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{
              duration: reducedMotion ? 0 : 1.8,
              ease: "easeInOut",
            }}
          />

          {/* Main animated path */}
          <motion.path
            d="M110 112 C175 112 230 66 300 66 S420 112 490 112 S620 66 680 66"
            stroke="url(#journeyGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{
              duration: reducedMotion ? 0 : 2.4,
              delay: 0.2,
              ease: "easeInOut",
            }}
          />

          {/* Moving light along the path */}
          {!reducedMotion && (
            <motion.circle
              r="5"
              fill="#8966F3"
              initial={{ opacity: 0 }}
              animate={
                isInView
                  ? {
                      opacity: [0, 1, 1, 0],
                      offsetDistance: ["0%", "100%"],
                    }
                  : {}
              }
              transition={{
                duration: 3,
                delay: 1.8,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                offsetPath:
                  'path("M110 112 C175 112 230 66 300 66 S420 112 490 112 S620 66 680 66")',
              }}
            />
          )}

          {steps.map((step, index) => (
            <g key={step.title}>
              <motion.circle
                cx={step.x}
                cy={step.y}
                r="20"
                fill={step.color}
                opacity=".13"
                filter="url(#nodeGlow)"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 0.8 } : {}}
                transition={{
                  delay: 0.4 + index * 0.35,
                  duration: 0.7,
                }}
              />

              <motion.circle
                cx={step.x}
                cy={step.y}
                r="10"
                fill="white"
                stroke={step.color}
                strokeWidth="3"
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{
                  delay: 0.5 + index * 0.35,
                  type: "spring",
                  stiffness: 180,
                  damping: 14,
                }}
              />

              <motion.circle
                cx={step.x}
                cy={step.y}
                r="3.5"
                fill={step.color}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{
                  delay: 0.7 + index * 0.35,
                }}
              />

              <motion.text
                x={step.x}
                y={step.y + 37}
                textAnchor="middle"
                fill="#191928"
                fontSize="12"
                fontWeight="600"
                initial={{ opacity: 0, y: 5 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.8 + index * 0.3,
                }}
              >
                {step.title}
              </motion.text>
            </g>
          ))}
        </svg>

        <div className="mt-1 grid grid-cols-2 gap-3 border-t border-[#EEE9F1] pt-4 sm:grid-cols-4">
          {steps.map((step) => (
            <div key={step.title}>
              <p className="text-[10px] leading-relaxed text-[#858294] sm:text-[11px]">
                {step.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ParticleAssembleHeading({ text, accentText = "", className = "" }) {
  const wrapperRef = useRef(null);
  const headingRef = useRef(null);
  const glHostRef = useRef(null);

  const [textVisible, setTextVisible] = useState(false);

  const isInView = useInView(wrapperRef, {
    once: true,
    amount: 0.35,
  });

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (reducedMotion) {
      setTextVisible(true);
      return;
    }

    let cancelled = false;
    let animationFrame = null;
    let renderer = null;

    async function initializeParticles() {
      try {
        // Wait for the actual web font before sampling the text.
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        if (cancelled) return;

        const heading = headingRef.current;
        const host = glHostRef.current;

        if (!heading || !host) return;

        const rect = heading.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        if (!width || !height) {
          setTextVisible(true);
          return;
        }

        // ------------------------------------------------
        // 1. CREATE THE TEXT MASK
        // ------------------------------------------------

        const mask = document.createElement("canvas");
        const maskScale = 2;

        mask.width = Math.ceil(width * maskScale);
        mask.height = Math.ceil(height * maskScale);

        const maskCtx = mask.getContext("2d", {
          willReadFrequently: true,
        });

        if (!maskCtx) {
          setTextVisible(true);
          return;
        }

        maskCtx.scale(maskScale, maskScale);

        const style = window.getComputedStyle(heading);

        const fontSize = parseFloat(style.fontSize);
        const fontWeight = style.fontWeight;
        const fontFamily = style.fontFamily;
        const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.08;

        maskCtx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
        maskCtx.textBaseline = "alphabetic";

        if ("letterSpacing" in maskCtx) {
          maskCtx.letterSpacing = style.letterSpacing;
        }

        const words = text.trim().split(/\s+/);
        const accentWords = accentText.trim()
          ? accentText.trim().split(/\s+/)
          : [];

        const accentStart = words.length - accentWords.length;

        // Match the existing heading's text wrapping.
        const lines = [];
        let currentLine = [];
        let currentWidth = 0;

        const spaceWidth = maskCtx.measureText(" ").width;

        words.forEach((word) => {
          const wordWidth = maskCtx.measureText(word).width;

          const nextWidth =
            currentWidth + (currentLine.length ? spaceWidth : 0) + wordWidth;

          if (currentLine.length && nextWidth > width) {
            lines.push(currentLine);
            currentLine = [word];
            currentWidth = wordWidth;
          } else {
            currentLine.push(word);
            currentWidth = nextWidth;
          }
        });

        if (currentLine.length) {
          lines.push(currentLine);
        }

        // Draw the heading and its gradient into the mask.
        let globalWordIndex = 0;

        lines.forEach((line, lineIndex) => {
          const baseline = fontSize * 0.88 + lineIndex * lineHeight;

          let x = 0;

          line.forEach((word) => {
            const wordWidth = maskCtx.measureText(word).width;

            if (globalWordIndex >= accentStart) {
              const gradient = maskCtx.createLinearGradient(
                x,
                0,
                x + wordWidth,
                0,
              );

              gradient.addColorStop(0, "#8966F3");
              gradient.addColorStop(0.55, "#A17BE9");
              gradient.addColorStop(1, "#E58B78");

              maskCtx.fillStyle = gradient;
            } else {
              maskCtx.fillStyle = "#191928";
            }

            maskCtx.fillText(word, x, baseline);

            x += wordWidth + spaceWidth;
            globalWordIndex++;
          });
        });

        // ------------------------------------------------
        // 2. SAMPLE PARTICLES ONCE
        // ------------------------------------------------

        const imageData = maskCtx.getImageData(0, 0, mask.width, mask.height);

        const data = imageData.data;
        const sampleStep = 3;

        const positions = [];
        const targets = [];
        const colors = [];
        const sizes = [];
        const delays = [];
        const drifts = [];

        for (let y = 0; y < mask.height; y += sampleStep) {
          for (let x = 0; x < mask.width; x += sampleStep) {
            const index = (y * mask.width + x) * 4;

            if (data[index + 3] < 110) continue;

            const targetX = x / maskScale;
            const targetY = y / maskScale;

            // Bottom-right particles assemble first.
            const diagonalPosition = (targetX / width + targetY / height) / 2;

            const delay = (1 - diagonalPosition) * 1.15;

            // Particles begin close to their final glyph positions.
            const offsetX = 10 + Math.random() * 34;
            const offsetY = 8 + Math.random() * 30;

            positions.push(targetX + offsetX, targetY + offsetY);

            targets.push(targetX, targetY);

            colors.push(
              data[index] / 255,
              data[index + 1] / 255,
              data[index + 2] / 255,
            );

            sizes.push(0.42 + Math.random() * 0.42);
            delays.push(delay * 1000);

            drifts.push((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10);
          }
        }

        if (cancelled) return;

        if (!positions.length) {
          setTextVisible(true);
          return;
        }

        // ------------------------------------------------
        // 3. INITIALIZE OGL / WEBGL
        // ------------------------------------------------

        const { Renderer, Geometry, Program, Mesh } = await import("ogl");

        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        renderer = new Renderer({
          alpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          dpr,
        });

        const gl = renderer.gl;

        gl.clearColor(0, 0, 0, 0);
        gl.disable(gl.DEPTH_TEST);

        // const canvas = renderer.canvas;
        const canvas = gl.canvas;

        canvas.style.position = "absolute";
        canvas.style.left = "0";
        canvas.style.top = "0";
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        canvas.style.pointerEvents = "none";

        host.appendChild(canvas);

        renderer.setSize(width, height);

        // ------------------------------------------------
        // 4. GPU VERTEX SHADER
        // ------------------------------------------------

        const vertex = `
          attribute vec2 aStart;
          attribute vec2 aTarget;
          attribute vec3 aColor;
          attribute float aSize;
          attribute float aDelay;
          attribute vec2 aDrift;

          uniform vec2 uResolution;
          uniform float uElapsed;
          uniform float uAssemblyDuration;
          uniform float uTotalAssemblyTime;
          uniform float uCrossfadeDuration;
          uniform float uDpr;

          varying vec3 vColor;
          varying float vOpacity;

          void main() {
            float localTime = uElapsed - aDelay;

            float progress = clamp(
              localTime / uAssemblyDuration,
              0.0,
              1.0
            );

            float eased = 1.0 - pow(1.0 - progress, 4.0);

            float drift = sin(progress * 3.14159265);

            vec2 currentPosition =
              aStart +
              (aTarget - aStart) * eased +
              aDrift * drift;

            // Convert pixel coordinates to clip space.
            vec2 clipPosition = vec2(
              (currentPosition.x / uResolution.x) * 2.0 - 1.0,
              1.0 - (currentPosition.y / uResolution.y) * 2.0
            );

            gl_Position = vec4(clipPosition, 0.0, 1.0);

            // Match the tiny dust-like particle size.
            gl_PointSize = aSize * 2.0 * uDpr;

            float fadeProgress = clamp(
              (uElapsed - uTotalAssemblyTime) /
              uCrossfadeDuration,
              0.0,
              1.0
            );

            vOpacity = step(0.0, localTime) *
              (1.0 - fadeProgress);

            vColor = aColor;
          }
        `;

        // ------------------------------------------------
        // 5. GPU FRAGMENT SHADER
        // ------------------------------------------------

        const fragment = `
          precision highp float;

          varying vec3 vColor;
          varying float vOpacity;

          void main() {
            vec2 centered = gl_PointCoord - vec2(0.5);

            float distanceFromCenter = length(centered);

            float alpha = 1.0 - smoothstep(
              0.30,
              0.50,
              distanceFromCenter
            );

            alpha *= vOpacity;

            if (alpha < 0.01) discard;

            gl_FragColor = vec4(vColor, alpha);
          }
        `;

        const geometry = new Geometry(gl, {
          aStart: {
            size: 2,
            data: new Float32Array(positions),
          },
          aTarget: {
            size: 2,
            data: new Float32Array(targets),
          },
          aColor: {
            size: 3,
            data: new Float32Array(colors),
          },
          aSize: {
            size: 1,
            data: new Float32Array(sizes),
          },
          aDelay: {
            size: 1,
            data: new Float32Array(delays),
          },
          aDrift: {
            size: 2,
            data: new Float32Array(drifts),
          },
        });

        const program = new Program(gl, {
          vertex,
          fragment,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uResolution: {
              value: [width, height],
            },
            uElapsed: {
              value: 0,
            },
            uAssemblyDuration: {
              value: 750,
            },
            uTotalAssemblyTime: {
              value: 1300,
            },
            uCrossfadeDuration: {
              value: 250,
            },
            uDpr: {
              value: dpr,
            },
          },
        });

        const particleMesh = new Mesh(gl, {
          geometry,
          program,
          mode: gl.POINTS,
        });

        // ------------------------------------------------
        // 6. ANIMATE EVERYTHING IN ONE GPU DRAW CALL
        // ------------------------------------------------

        let startTime = null;
        let textRevealStarted = false;

        const totalAssemblyTime = 1000;
        const crossfadeDuration = 100;

        function draw(timestamp) {
          if (cancelled) return;

          if (startTime === null) {
            startTime = timestamp;
          }

          const elapsed = timestamp - startTime;

          program.uniforms.uElapsed.value = elapsed;

          renderer.render({
            scene: particleMesh,
          });

          // Reveal the real HTML heading after assembly.
          if (elapsed >= totalAssemblyTime && !textRevealStarted) {
            textRevealStarted = true;
            setTextVisible(true);
          }

          if (elapsed < totalAssemblyTime + crossfadeDuration) {
            animationFrame = requestAnimationFrame(draw);
          } else {
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
        }

        animationFrame = requestAnimationFrame(draw);
      } catch (error) {
        console.error("OGL particle animation failed:", error);

        if (!cancelled) {
          setTextVisible(true);
        }
      }
    }

    initializeParticles();

    return () => {
      cancelled = true;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      if (renderer) {
        renderer.gl.getExtension("WEBGL_lose_context")?.loseContext();
        // renderer.canvas.remove();
        renderer.gl.canvas.remove();
      }
    };
  }, [isInView, reducedMotion, text, accentText]);

  const prefix = accentText
    ? text.slice(0, text.lastIndexOf(accentText))
    : text;

  return (
    <div ref={wrapperRef} className="relative">
      {/* Invisible layout reference */}
      <h2
        ref={headingRef}
        aria-hidden="true"
        className={`${className} opacity-0`}
      >
        {text}
      </h2>

      {/* GPU-powered particle renderer */}
      <div
        ref={glHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10"
      />

      {/* Real typography takes over after assembly */}
      <motion.h2
        aria-label={text}
        initial={{ opacity: 0 }}
        animate={{
          opacity: textVisible || reducedMotion ? 1 : 0,
        }}
        transition={{
          duration: 0.45,
          ease: "easeOut",
        }}
        className={`${className} absolute left-0 top-0 w-full`}
      >
        {prefix}
        {accentText && (
          <span className="bg-gradient-to-r from-[#8966F3] via-[#A17BE9] to-[#E58B78] bg-clip-text text-transparent">
            {accentText}
          </span>
        )}
      </motion.h2>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FCFAF8] px-5 py-24 sm:px-8 lg:px-16 lg:py-12"
    >
      {/* Background decorative SVG */}
      <svg
        className="pointer-events-none absolute -right-36 top-20 w-[500px] opacity-[0.18]"
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="250" cy="250" r="180" stroke="#A17BE9" strokeWidth="1" />

        <circle
          cx="250"
          cy="250"
          r="130"
          stroke="#A17BE9"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
      </svg>

      <div className="relative mx-auto max-w-[1280px]">
        {/* Section heading */}
        <Reveal>
          <div className="mb-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#8966F3]" />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#777789]">
                02 / WHO WE ARE
              </p>
            </div>

            <p className="hidden text-[11px] tracking-[0.16em] text-[#A09CAB] sm:block">
              PURPOSE BEFORE TECHNOLOGY
            </p>
          </div>
        </Reveal>

        {/* Main editorial content */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
          <Reveal delay={0.1}>
            <div>
              <p className="mb-6 text-sm font-medium text-[#8966F3]">
                A different way to build.
              </p>

              <ParticleAssembleHeading
                text="Technology should solve something meaningful."
                accentText="meaningful."
                className="max-w-[700px] font-[var(--font-manrope)] text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[1.08] tracking-[-0.065em]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="flex flex-col justify-end lg:pb-2">
              <p className="mb-5 text-xs font-bold tracking-[0.18em] text-[#A09CAB]">
                WHO WE ARE
              </p>

              <p className="max-w-[510px] font-[var(--font-manrope)] text-xl font-semibold leading-[1.5] tracking-[-0.025em] text-[#292638] sm:text-2xl">
                We are a technology company building products and digital
                solutions around problems that matter.
              </p>

              <p className="mt-5 max-w-[490px] text-sm leading-[1.9] text-[#777789]">
                From developing our own software products to engineering
                applications for businesses, we believe good technology begins
                with understanding the problem.
              </p>

              <p className="mt-3 max-w-[490px] text-sm leading-[1.9] text-[#777789]">
                We explore ideas, build practical solutions and keep looking for
                better ways to make technology useful.
              </p>

              <a
                href="#products"
                className="group mt-8 inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#7655F1]"
              >
                Discover what we're building
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DED5F6] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#8966F3] group-hover:text-white">
                  <FiArrowUpRight size={16} />
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Animated visual */}
        <Reveal delay={0.15} className="mt-20">
          {/* <AnimatedJourney /> */}
          <JourneyTimeline />
        </Reveal>
      </div>
    </section>
  );
}

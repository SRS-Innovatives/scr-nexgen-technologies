"use client";

import { useState } from "react";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";

const CONTACT_EMAIL = "hello@yourcompany.com";

export default function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const subject = encodeURIComponent(
      `Project enquiry from ${data.get("name")}`,
    );

    const body = encodeURIComponent(
      `Name: ${data.get("name")}\n` +
        `Email: ${data.get("email")}\n` +
        `Project: ${data.get("projectType")}\n\n` +
        `Details:\n${data.get("message")}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FCFAF8] px-4 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[30px] bg-[#211D2B] text-white"
      >
        {/* Atmospheric light */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-48 h-[600px] w-[600px] rounded-full bg-[#7955B9]/25 blur-[130px]" />
          <div className="absolute -bottom-64 left-[15%] h-[450px] w-[650px] rounded-full bg-[#51417C]/20 blur-[120px]" />

          {/* Fine background grid */}
          <div
            className="absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
              backgroundSize: "55px 55px",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 grid gap-14 px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.05fr_0.75fr] lg:gap-16 lg:px-20 lg:py-20">
          {/* LEFT: Editorial typography */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#B69AF6] shadow-[0_0_12px_#B69AF6]" />
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C4B7DF]">
                  HAVE A PROJECT IN MIND?
                </span>
              </div>

              <h2 className="mt-12 font-[var(--font-manrope)] text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.085em]">
                Let's
                <br />
                make
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C4A9F6] via-[#AFA2E8] to-[#E6B9C7]">
                  it happen.
                </span>
              </h2>

              <p className="mt-8 max-w-[370px] text-[13px] leading-7 text-white/55 sm:text-sm">
                Every meaningful solution starts with a conversation. Tell us
                what you're thinking. We'll help you figure out what's possible.
              </p>
            </div>

            {/* Bottom information */}
            <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[9px] tracking-[0.18em] text-white/35">
                  DIRECT CONTACT
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-[#C4A9F6]"
                >
                  {CONTACT_EMAIL}
                  <FiArrowUpRight size={14} />
                </a>
              </div>

              <span className="text-[9px] tracking-[0.16em] text-white/30">
                IDEAS → ENGINEERING → IMPACT
              </span>
            </div>
          </div>

          {/* RIGHT: Integrated form */}
          <div className="relative lg:border-l lg:border-white/10 lg:pl-12">
            <div className="mb-10">
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#B69AF6]">
                START A CONVERSATION
              </span>

              <h3 className="mt-3 font-[var(--font-manrope)] text-[25px] font-semibold tracking-[-0.045em]">
                What can we help you build?
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/45">
                Share a few details and let's take it from there.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label className="mb-2 block text-[9px] font-semibold tracking-[0.13em] text-white/50">
                  YOUR NAME
                </label>
                <input
                  name="name"
                  required
                  placeholder="How should we call you?"
                  className="w-full border-b border-white/15 bg-transparent py-3 text-[13px] text-white outline-none placeholder:text-white/25 transition-colors focus:border-[#B69AF6]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[9px] font-semibold tracking-[0.13em] text-white/50">
                  EMAIL ADDRESS
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Where can we reach you?"
                  className="w-full border-b border-white/15 bg-transparent py-3 text-[13px] text-white outline-none placeholder:text-white/25 transition-colors focus:border-[#B69AF6]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[9px] font-semibold tracking-[0.13em] text-white/50">
                  PROJECT TYPE
                </label>
                <select
                  name="projectType"
                  required
                  defaultValue=""
                  className="w-full border-b border-white/15 bg-transparent py-3 text-[13px] text-white/65 outline-none transition-colors focus:border-[#B69AF6] [&>option]:bg-[#211D2B] [&>option]:text-white"
                >
                  <option value="" disabled>
                    Select what you have in mind
                  </option>
                  <option>Custom software</option>
                  <option>ERP / Business systems</option>
                  <option>Automation</option>
                  <option>Product development</option>
                  <option>Something else</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[9px] font-semibold tracking-[0.13em] text-white/50">
                  TELL US ABOUT YOUR IDEA
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="A little context about your project..."
                  className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-[13px] leading-6 text-white outline-none placeholder:text-white/25 transition-colors focus:border-[#B69AF6]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between rounded-full bg-[#B69AF6] px-6 py-4 text-[11px] font-bold text-[#211D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_35px_rgba(182,154,246,.2)]"
              >
                {submitted ? "Continue in your email app" : "Send your enquiry"}

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#211D2B]/10 transition-transform duration-300 group-hover:translate-x-1">
                  <FiArrowRight size={15} />
                </span>
              </button>

              <p className="text-center text-[9px] text-white/30">
                No pressure. Just a conversation.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom signature */}
        <div className="relative z-10 flex flex-col justify-between gap-3 border-t border-white/10 px-7 py-5 sm:flex-row sm:items-center sm:px-12 lg:px-20">
          <span className="text-[9px] font-semibold tracking-[0.18em] text-white/40">
            BUILT WITH INTENTION.
          </span>
          <span className="text-[9px] tracking-[0.12em] text-white/30">
            LET'S CREATE SOMETHING THAT MATTERS.
          </span>
        </div>
      </motion.div>
    </section>
  );
}

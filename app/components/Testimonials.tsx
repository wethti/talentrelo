"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quotes } from "@phosphor-icons/react";

const testimonials = [
  {
    quote:
      "Talentrelo didn't just prepare my application — they built a story that made my case impossible to deny. Three months from our first call to my EB-1A approval.",
    name: "Dr. Anastasia Voronova",
    role: "Principal ML Researcher",
    company: "OpenAI",
    path: "Russia → USA",
    category: "EB-1A",
  },
  {
    quote:
      "I'd been told my profile wasn't strong enough for an O-1. Talentrelo's team found angles and achievements I'd completely overlooked. Approved in 47 days.",
    name: "Marcus Osei-Bonsu",
    role: "Award-Winning Cinematographer",
    company: "A24 Films",
    path: "Ghana → USA",
    category: "O-1B",
  },
  {
    quote:
      "What sets them apart is the PR strategy layer. They secured speaking slots, peer reviews, and press coverage that directly addressed every visa criterion. Methodical.",
    name: "Yuki Hashimoto",
    role: "Biotech Founder & CEO",
    company: "ClearPath Therapeutics",
    path: "Japan → USA",
    category: "EB-1A",
  },
  {
    quote:
      "From RFE response to final approval, their team was available around the clock. The quality of the written arguments was like nothing I'd seen from any immigration firm.",
    name: "Sofia Reyes Montoya",
    role: "International Concert Pianist",
    company: "Carnegie Hall Resident Artist",
    path: "Mexico → USA",
    category: "O-1B",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-24 lg:py-36 bg-[#FAFAF8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
              Success Stories
            </p>
            <h2 className="text-[clamp(40px,5vw,64px)] font-semibold tracking-tighter leading-none text-[#100F0E]">
              Approved.
              <br />
              <span className="text-[#100F0E]/22">Every time.</span>
            </h2>
          </motion.div>

          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-11 h-11 rounded-full border border-[#100F0E]/18 flex items-center justify-center text-[#100F0E] hover:bg-[#100F0E] hover:text-white hover:border-[#100F0E] transition-all duration-200 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="w-11 h-11 rounded-full bg-[#100F0E] flex items-center justify-center text-white hover:bg-[#59031A] transition-all duration-200 active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6">
          {/* Main quote */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-[24px] p-8 lg:p-12 border border-[#100F0E]/7 shadow-[0_20px_64px_-20px_rgba(16,15,14,0.07)]"
            >
              <Quotes
                weight="fill"
                className="text-[#59031A] w-8 h-8 mb-7 opacity-80"
              />
              <p className="text-[clamp(17px,2vw,22px)] text-[#100F0E] leading-[1.5] font-medium mb-10 tracking-tight">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#100F0E] text-[15px]">
                    {testimonials[current].name}
                  </p>
                  <p className="text-[13px] text-[#100F0E]/45 mt-0.5">
                    {testimonials[current].role}
                  </p>
                  <p className="text-[12px] text-[#100F0E]/32 mt-0.5">
                    {testimonials[current].company}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="inline-block bg-[#59031A] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full mb-2">
                    {testimonials[current].category}
                  </span>
                  <p className="text-[11px] text-[#100F0E]/32">
                    {testimonials[current].path}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Sidebar list */}
          <div className="flex flex-col gap-2.5">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setCurrent(i)}
                className={`text-left px-5 py-4 rounded-[16px] border transition-all duration-200 ${
                  i === current
                    ? "bg-white border-[#100F0E]/10 shadow-[0_4px_20px_rgba(16,15,14,0.05)]"
                    : "bg-transparent border-transparent hover:bg-white/60"
                }`}
              >
                <p
                  className={`text-[13px] font-semibold mb-0.5 transition-colors duration-200 ${
                    i === current
                      ? "text-[#100F0E]"
                      : "text-[#100F0E]/42"
                  }`}
                >
                  {t.name}
                </p>
                <p
                  className={`text-[12px] transition-colors duration-200 ${
                    i === current ? "text-[#100F0E]/45" : "text-[#100F0E]/25"
                  }`}
                >
                  {t.role} · {t.category}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-[#59031A] w-7"
                  : "bg-[#100F0E]/18 w-1.5"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

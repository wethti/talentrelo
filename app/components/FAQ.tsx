"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "@phosphor-icons/react";

const faqs = [
  {
    q: "What is the difference between EB-1 and O-1?",
    a: "The EB-1 is an immigrant visa (Green Card) granting permanent residency, while the O-1 is a non-immigrant work visa. EB-1A and O-1A share similar criteria — extraordinary ability — but different standards of proof. Many clients pursue both simultaneously: O-1 for immediate work authorization while the EB-1 processes.",
  },
  {
    q: "Do I need to hire an immigration attorney separately?",
    a: "Our service is the PR and documentation strategy layer. We work alongside your immigration attorney, or can refer you to trusted partners. We prepare the evidence portfolio, draft the support letters, build the PR strategy, and coordinate everything — your attorney handles the legal filing.",
  },
  {
    q: "How do you assess whether I qualify?",
    a: "We start with a complimentary 30-minute discovery call. We review your achievements, publications, salary history, awards, memberships, and media coverage against the USCIS criteria. If you have a viable case, we'll outline exactly which evidence gaps we'd address — and how.",
  },
  {
    q: "What if USCIS issues a Request for Evidence (RFE)?",
    a: "We're with you through the entire process. Our engagement includes RFE response preparation at no additional cost. We have not lost a case that received an RFE when we prepared the original petition.",
  },
  {
    q: "How long does the process take from engagement to filing?",
    a: "For most clients, we're ready to file within 8–12 weeks of engagement. This covers the PR strategy, evidence gathering and writing, declarations, and final review. Premium processing can yield initial USCIS decisions in 2–5 weeks after filing.",
  },
  {
    q: "Can you help if I'm currently outside the United States?",
    a: "Absolutely. Most of our clients are outside the U.S. when they begin. Both EB-1 and O-1 can be filed from abroad, and we work with clients across 38 countries. Your location has no bearing on the strength of your case.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 lg:py-36 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[38%_62%] gap-16 lg:gap-24">
          {/* Left — sticky heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-24 self-start"
          >
            <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
              FAQ
            </p>
            <h2 className="text-[clamp(40px,4.5vw,60px)] font-semibold tracking-tighter leading-none text-[#100F0E] mb-6">
              Questions,
              <br />
              answered.
            </h2>
            <p className="text-[15px] text-[#100F0E]/48 leading-relaxed max-w-[32ch]">
              Still have questions? Book a free call and we'll walk you through
              everything specific to your situation.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center bg-[#59031A] hover:bg-[#420116] text-white text-[13px] font-semibold px-6 py-3 rounded-full mt-8 transition-all duration-200 active:scale-[0.96]"
            >
              Book a Free Call
            </a>
          </motion.div>

          {/* Right — accordion */}
          <div className="divide-y divide-[#100F0E]/8">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  className="w-full flex items-start justify-between gap-6 py-7 text-left group"
                >
                  <span
                    className={`text-[15px] font-medium leading-snug transition-colors duration-200 ${
                      open === index
                        ? "text-[#100F0E]"
                        : "text-[#100F0E]/65 group-hover:text-[#100F0E]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                      open === index
                        ? "bg-[#59031A] text-white"
                        : "bg-[#100F0E]/7 text-[#100F0E]"
                    }`}
                  >
                    {open === index ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {open === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-[14px] text-[#100F0E]/55 leading-relaxed pb-7">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

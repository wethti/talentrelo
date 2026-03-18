"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We analyze your background, achievements, and goals to identify the optimal visa pathway and map out the exact evidence you're missing.",
  },
  {
    number: "02",
    title: "PR Strategy",
    description:
      "We build a targeted plan — press coverage, expert declarations, publications, awards — calibrated to satisfy every USCIS criterion for your category.",
  },
  {
    number: "03",
    title: "Evidence Portfolio",
    description:
      "Our team curates, writes, and structures your complete evidence package. Every document is positioned to meet and exceed adjudication standards.",
  },
  {
    number: "04",
    title: "Filing & Support",
    description:
      "We coordinate with your attorney, submit the petition, and stand by you through RFEs, interviews, and all the way to your final approval.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-36 bg-[#100F0E]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
        >
          <div>
            <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
              How It Works
            </p>
            <h2 className="text-[clamp(40px,5vw,64px)] font-semibold tracking-tighter leading-none text-white">
              From candidate
              <br />
              to approved.
            </h2>
          </div>
          <p className="text-[15px] text-white/38 leading-relaxed max-w-[38ch]">
            A four-phase process that leaves nothing to chance. Average time
            from first consultation to filing: 8–12 weeks.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/6 rounded-2xl overflow-hidden">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#100F0E] p-8 relative group hover:bg-white/[0.03] transition-colors duration-300"
            >
              {/* Big ghost number */}
              <span className="absolute top-6 right-7 text-[52px] font-semibold text-white/5 font-mono leading-none select-none">
                {step.number}
              </span>

              {/* Dot */}
              <div className="w-9 h-9 rounded-xl bg-[#59031A]/18 border border-[#59031A]/25 flex items-center justify-center mb-7">
                <div className="w-2 h-2 rounded-full bg-[#59031A]" />
              </div>

              <h3 className="text-[18px] font-semibold text-white mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-[13px] text-white/42 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/8 px-8 py-6"
        >
          <div>
            <p className="text-white font-semibold text-[16px] mb-1">
              Ready to start?
            </p>
            <p className="text-white/38 text-[13px]">
              Book a free 30-minute discovery call — no obligation.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 bg-[#59031A] hover:bg-[#420116] text-white font-semibold text-[13px] px-6 py-3 rounded-full transition-all duration-200 active:scale-[0.96]"
          >
            Book Free Call
          </a>
        </motion.div>
      </div>
    </section>
  );
}

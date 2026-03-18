"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export default function CTA() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
    visa: "eb1a",
    background: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-[14px] placeholder:text-white/22 focus:outline-none focus:border-[#59031A]/55 focus:bg-white/8 transition-all duration-200";

  return (
    <section id="contact" className="py-24 lg:py-36 bg-[#100F0E] relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          opacity: 0.022,
        }}
      />
      {/* Accent blob */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(89,3,26,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
              Get Started
            </p>
            <h2 className="text-[clamp(38px,4.5vw,62px)] font-semibold tracking-tighter leading-[0.95] text-white mb-8">
              Start your
              <br />
              extraordinary
              <br />
              ability case.
            </h2>
            <p className="text-[15px] text-white/42 leading-relaxed mb-10 max-w-[36ch]">
              Submit your details and we'll reach out within one business day to
              schedule your free 30-minute assessment — no obligations.
            </p>

            <div className="space-y-4">
              {[
                { n: "01", text: "Submit your profile below" },
                { n: "02", text: "Receive a same-day response from our team" },
                { n: "03", text: "30-minute call to review your case" },
                { n: "04", text: "Custom roadmap and transparent pricing" },
              ].map((item) => (
                <div key={item.n} className="flex items-center gap-5">
                  <span className="text-[11px] font-mono text-[#59031A]/80 w-6 shrink-0">
                    {item.n}
                  </span>
                  <span className="text-[14px] text-white/45">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="bg-white/[0.04] backdrop-blur-sm rounded-[24px] p-8 lg:p-10 border border-white/8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.1em]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. Jane Doe"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.1em]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.1em]">
                      Country of Citizenship
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Germany"
                      value={form.country}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, country: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.1em]">
                      Visa Interest
                    </label>
                    <select
                      value={form.visa}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, visa: e.target.value }))
                      }
                      className={`${inputClass} appearance-none cursor-pointer`}
                    >
                      <option value="eb1a" className="bg-[#1a1a1a]">
                        EB-1A — Extraordinary Ability
                      </option>
                      <option value="eb1b" className="bg-[#1a1a1a]">
                        EB-1B — Outstanding Researcher
                      </option>
                      <option value="o1a" className="bg-[#1a1a1a]">
                        O-1A — Sciences &amp; Business
                      </option>
                      <option value="o1b" className="bg-[#1a1a1a]">
                        O-1B — Arts &amp; Entertainment
                      </option>
                      <option value="unsure" className="bg-[#1a1a1a]">
                        Not Sure — Need Guidance
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.1em]">
                    Brief Background
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Your field, notable achievements, publications, awards..."
                    value={form.background}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, background: e.target.value }))
                    }
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#59031A] hover:bg-[#420116] text-white font-semibold py-4 rounded-xl transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 text-[14px] group"
                >
                  Request Free Assessment
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    weight="bold"
                  />
                </button>

                <p className="text-[11px] text-white/22 text-center pt-1">
                  No obligation. Response within one business day.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/[0.04] backdrop-blur-sm rounded-[24px] p-12 border border-white/8 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#59031A]/25 flex items-center justify-center mx-auto mb-6 border border-[#59031A]/30">
                  <div className="w-5 h-5 rounded-full bg-[#59031A]" />
                </div>
                <h3 className="text-[22px] font-semibold text-white mb-3 tracking-tight">
                  Submission received.
                </h3>
                <p className="text-[14px] text-white/45 leading-relaxed">
                  We'll review your profile and reach out within one business
                  day to schedule your assessment call.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

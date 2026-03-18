"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 340,
    suffix: "+",
    label: "Cases Approved",
    sub: "since 2019",
    decimals: 0,
  },
  {
    value: 97.4,
    suffix: "%",
    label: "Approval Rate",
    sub: "across all visa categories",
    decimals: 1,
  },
  {
    value: 38,
    suffix: "",
    label: "Countries",
    sub: "clients represented worldwide",
    decimals: 0,
  },
  {
    value: 8,
    suffix: " wks",
    label: "Avg. Filing Time",
    sub: "from engagement to submission",
    decimals: 0,
  },
];

function AnimatedCounter({
  value,
  suffix,
  decimals,
}: {
  value: number;
  suffix: string;
  decimals: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1600;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * value);
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  const display =
    decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      id="results"
      className="py-24 lg:py-36 bg-[#F3F1EE]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
            Track Record
          </p>
          <h2 className="text-[clamp(40px,5vw,64px)] font-semibold tracking-tighter leading-none text-[#100F0E]">
            Numbers that speak.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#100F0E]/10 rounded-3xl overflow-hidden shadow-[0_20px_60px_-20px_rgba(16,15,14,0.06)]">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#F3F1EE] px-8 py-12 text-center"
            >
              <p className="text-[clamp(36px,4vw,56px)] font-semibold tracking-tighter text-[#100F0E] leading-none mb-3">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="text-[15px] font-semibold text-[#100F0E] mb-1">
                {stat.label}
              </p>
              <p className="text-[12px] text-[#100F0E]/38">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

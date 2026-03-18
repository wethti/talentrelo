"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  type Variants,
} from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle, Star } from "@phosphor-icons/react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.25,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section className="min-h-[100dvh] relative overflow-hidden bg-[#FAFAF8] flex items-center">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#100F0E 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.025,
        }}
      />

      {/* Accent blob */}
      <div
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(89,3,26,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-12 lg:gap-16 items-center">
          {/* ── Left content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-7"
          >
            {/* Pill tag */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59031A] bg-[#59031A]/8 px-3.5 py-1.5 rounded-full border border-[#59031A]/18 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#59031A] animate-pulse" />
                EB-1 &amp; O-1 Visa Specialists
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-[clamp(48px,5.5vw,76px)] font-semibold tracking-tighter leading-[0.93] text-[#100F0E]"
            >
              Your extraordinary
              <br />
              ability,
              <br />
              <span className="text-[#59031A]">recognized.</span>
            </motion.h1>

            {/* Body */}
            <motion.p
              variants={itemVariants}
              className="text-[17px] text-[#100F0E]/52 leading-relaxed max-w-[50ch]"
            >
              We build the PR case that proves your talent meets America's
              highest visa standards. Strategic positioning, precise
              documentation, full-cycle support.
            </motion.p>

            {/* Feature list */}
            <motion.ul variants={itemVariants} className="space-y-3">
              {[
                "EB-1A Extraordinary Ability — no employer sponsorship required",
                "O-1A/B Outstanding Achievement — fastest path to U.S. work authorization",
                "End-to-end PR strategy built to satisfy every USCIS criterion",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] text-[#100F0E]/62"
                >
                  <CheckCircle
                    weight="fill"
                    className="text-[#59031A] w-4 h-4 mt-[1px] shrink-0"
                  />
                  {item}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-5 pt-1"
            >
              <a
                href="#contact"
                className="bg-[#59031A] hover:bg-[#420116] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 active:scale-[0.96] text-[14px]"
              >
                Free Assessment
              </a>
              <a
                href="#results"
                className="flex items-center gap-2 text-[14px] font-semibold text-[#100F0E]/70 hover:text-[#100F0E] transition-colors duration-200 group"
              >
                See our results
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  weight="bold"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <HeroCard />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-[#100F0E]/25 tracking-[0.15em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-9"
          style={{
            background:
              "linear-gradient(to bottom, rgba(16,15,14,0.25), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

function HeroCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useTransform(my, [-120, 120], [6, -6]);
  const rotY = useTransform(mx, [-120, 120], [-6, 6]);
  const springX = useSpring(rotX, { stiffness: 140, damping: 28 });
  const springY = useSpring(rotY, { stiffness: 140, damping: 28 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left - rect.width / 2);
    my.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[4/5]"
    >
      {/* Main image card */}
      <div className="absolute inset-0 rounded-[28px] overflow-hidden border border-[#100F0E]/10 shadow-[0_48px_96px_-24px_rgba(16,15,14,0.18)]">
        <img
          src="https://picsum.photos/seed/professional-consult/800/1000"
          alt="Professional consultation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100F0E]/55 via-transparent to-transparent" />
      </div>

      {/* Floating approval rate — top right */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-5 -right-5 bg-white/92 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_32px_rgba(16,15,14,0.14)] border border-white/60"
        style={{ transform: "translateZ(36px)" }}
      >
        <p className="text-[10px] font-medium text-[#100F0E]/40 mb-1 tracking-wide uppercase">
          Approval Rate
        </p>
        <p className="text-[28px] font-semibold text-[#100F0E] tracking-tight leading-none">
          97.4%
        </p>
        <div className="flex gap-0.5 mt-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} weight="fill" className="w-3 h-3 text-[#59031A]" />
          ))}
        </div>
      </motion.div>

      {/* Floating cases — bottom left */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -bottom-5 -left-5 bg-[#59031A] rounded-2xl px-5 py-4 shadow-[0_12px_36px_rgba(89,3,26,0.35)]"
        style={{ transform: "translateZ(44px)" }}
      >
        <p className="text-[10px] font-medium text-white/55 mb-1 tracking-wide uppercase">
          Successful Cases
        </p>
        <p className="text-[28px] font-semibold text-white tracking-tight leading-none">
          340+
        </p>
        <p className="text-[11px] text-white/45 mt-1">since 2019</p>
      </motion.div>

      {/* Bottom glass strip */}
      <div
        className="absolute bottom-5 left-4 right-4 rounded-xl p-3.5 border border-white/18"
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          transform: "translateZ(22px)",
        }}
      >
        <p className="text-[10px] text-white/50 mb-0.5">Latest approval</p>
        <p className="text-[13px] font-semibold text-white">
          Principal Data Scientist — EB-1A
        </p>
        <p className="text-[11px] text-white/45">
          Google DeepMind · Mountain View, CA
        </p>
      </div>
    </motion.div>
  );
}

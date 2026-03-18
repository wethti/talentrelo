"use client";

import { motion } from "framer-motion";
import { ArrowRight, Medal, Lightning } from "@phosphor-icons/react";

const services = [
  {
    id: "eb1",
    tag: "EB-1 Visa",
    subtitle: "Permanent Residency — No Employer Sponsorship",
    title: "Extraordinary Ability",
    description:
      "The EB-1A is America's highest-tier permanent visa — designed for individuals at the very top of their field. Scientists, researchers, executives, artists, athletes. No job offer needed. We build the evidence portfolio that demonstrates your sustained national or international acclaim.",
    highlights: [
      "Self-petition — no employer sponsorship required",
      "No PERM labor certification needed",
      "Spouse and children eligible for Green Card",
      "Fastest path to permanent U.S. residency",
    ],
    criteria: [
      "Original contributions of major significance",
      "High salary relative to peers",
      "Judging others' work in your field",
      "Critical role in distinguished organizations",
      "Published material and media coverage",
    ],
    icon: Medal,
    image: "https://picsum.photos/seed/lab-research-scientist/700/900",
  },
  {
    id: "o1",
    tag: "O-1 Visa",
    subtitle: "Non-Immigrant · Renewable · Fast-Track",
    title: "Outstanding Achievement",
    description:
      "The O-1A/B is the preferred visa for exceptional talent needing U.S. work authorization quickly. While non-immigrant, it establishes your U.S. presence and can run concurrently with an EB-1 petition. We handle the PR groundwork that makes your case impossible to deny.",
    highlights: [
      "Approval in 2–6 weeks with premium processing",
      "Renewable indefinitely in 3-year increments",
      "O-2 visas available for essential support personnel",
      "Concurrent EB-1 filing possible",
    ],
    criteria: [
      "National or international awards and prizes",
      "Membership in exclusive professional associations",
      "Published material about your work",
      "Contributions of major significance",
      "High remuneration in your field",
    ],
    icon: Lightning,
    image: "https://picsum.photos/seed/executive-boardroom-window/700/900",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-36 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <p className="text-[11px] font-semibold text-[#59031A] tracking-[0.16em] uppercase mb-5">
            Visa Programs
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="text-[clamp(40px,5vw,64px)] font-semibold tracking-tighter leading-none text-[#100F0E]">
              Two programs.
              <br />
              One standard:
              <br />
              <span className="text-[#100F0E]/25">exceptional.</span>
            </h2>
            <p className="text-[15px] text-[#100F0E]/52 leading-relaxed max-w-[38ch] lg:text-right">
              Both EB-1 and O-1 demand proof of extraordinary ability. We
              specialize in building that proof — systematically, compellingly,
              completely.
            </p>
          </div>
        </motion.div>

        {/* Service cards — zig-zag */}
        <div className="space-y-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const isReversed = index % 2 === 1;
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 rounded-[28px] overflow-hidden border border-[#100F0E]/8 shadow-[0_24px_72px_-24px_rgba(16,15,14,0.09)]"
    >
      {/* Image */}
      <div
        className={`relative h-[280px] lg:h-auto min-h-[400px] ${isReversed ? "lg:order-2" : ""}`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className={`absolute inset-0 ${isReversed ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-transparent via-transparent to-[#100F0E]/30`}
        />
        <div className="absolute top-6 left-6">
          <span className="bg-white/88 backdrop-blur-sm text-[#100F0E] text-[11px] font-semibold px-3.5 py-1.5 rounded-full tracking-wide">
            {service.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`bg-white px-8 py-10 lg:px-12 lg:py-14 flex flex-col ${isReversed ? "lg:order-1" : ""}`}
      >
        <div className="flex items-center gap-3 mb-7">
          <div className="w-9 h-9 rounded-xl bg-[#59031A]/10 flex items-center justify-center">
            <Icon weight="fill" className="w-4.5 h-4.5 text-[#59031A]" />
          </div>
          <p className="text-[12px] font-medium text-[#100F0E]/38 tracking-wide">
            {service.subtitle}
          </p>
        </div>

        <h3 className="text-[clamp(28px,3vw,40px)] font-semibold tracking-tight text-[#100F0E] mb-4 leading-tight">
          {service.title}
        </h3>

        <p className="text-[15px] text-[#100F0E]/52 leading-relaxed mb-8">
          {service.description}
        </p>

        <div className="space-y-2.5 mb-10">
          {service.highlights.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 text-[13px] text-[#100F0E]/62"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#59031A] mt-1.5 shrink-0" />
              {item}
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#59031A] group mt-auto"
        >
          Get your case assessed
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
            weight="bold"
          />
        </a>
      </div>
    </motion.div>
  );
}

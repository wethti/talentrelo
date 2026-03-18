"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { href: "#services", label: "Visa Types" },
  { href: "#process", label: "How It Works" },
  { href: "#results", label: "Results" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAFAF8]/92 backdrop-blur-md border-b border-[#100F0E]/8 shadow-[0_1px_0_rgba(16,15,14,0.05)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-[#100F0E] font-semibold text-[17px] tracking-tight select-none"
        >
          Talentrelo<span className="text-[#59031A]">.</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[13px] text-[#100F0E]/55 hover:text-[#100F0E] transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-5">
          <span className="hidden md:block text-[12px] text-[#100F0E]/30 font-medium tracking-wide">
            en
          </span>
          <a
            href="#contact"
            className="bg-[#59031A] hover:bg-[#420116] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all duration-200 active:scale-[0.96] hidden sm:block"
          >
            Free Assessment
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-[22px] h-[1.5px] bg-[#100F0E] transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`block w-[22px] h-[1.5px] bg-[#100F0E] transition-all duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-[22px] h-[1.5px] bg-[#100F0E] transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAFAF8] border-b border-[#100F0E]/8 overflow-hidden"
          >
            <div className="px-6 pb-5 pt-2 space-y-0">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex py-4 text-[14px] font-medium text-[#100F0E]/65 hover:text-[#100F0E] border-b border-[#100F0E]/6 last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block mt-4 bg-[#59031A] text-white text-center text-[13px] font-semibold px-5 py-3 rounded-full"
              >
                Free Assessment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

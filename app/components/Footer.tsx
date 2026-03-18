export default function Footer() {
  const services = [
    "EB-1A — Extraordinary Ability",
    "EB-1B — Outstanding Researcher",
    "O-1A — Sciences & Business",
    "O-1B — Arts & Entertainment",
    "Concurrent EB-1 + O-1 Filing",
  ];

  const resources = [
    "Visa Eligibility Check",
    "EB-1 Criteria Guide",
    "O-1 Criteria Guide",
    "Case Studies",
    "Blog",
  ];

  return (
    <footer className="bg-[#0C0B0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_1.2fr] gap-12 mb-14">
          {/* Brand */}
          <div>
            <p className="text-white font-semibold text-[18px] tracking-tight mb-4">
              Talentrelo<span className="text-[#59031A]">.</span>
            </p>
            <p className="text-white/30 text-[13px] leading-relaxed max-w-[26ch] mb-6">
              The extraordinary talent visa firm. EB-1 and O-1 cases built
              through precision PR strategy. Operating since 2019.
            </p>
            <div className="flex gap-5">
              {["LinkedIn", "X (Twitter)", "Telegram"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[12px] text-white/25 hover:text-white/60 transition-colors duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-white/42 text-[11px] font-semibold uppercase tracking-[0.14em] mb-5">
              Services
            </p>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-[13px] text-white/28 hover:text-white/60 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="text-white/42 text-[11px] font-semibold uppercase tracking-[0.14em] mb-5">
              Resources
            </p>
            <ul className="space-y-3">
              {resources.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] text-white/28 hover:text-white/60 transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/42 text-[11px] font-semibold uppercase tracking-[0.14em] mb-5">
              Contact
            </p>
            <ul className="space-y-3 text-[13px] text-white/28">
              <li>
                <a
                  href="mailto:info@talentrelo.law"
                  className="hover:text-white/60 transition-colors duration-200"
                >
                  info@talentrelo.law
                </a>
              </li>
              <li>+1 (312) 847-1928</li>
              <li className="leading-relaxed">
                44 West 28th Street
                <br />
                New York, NY 10001
              </li>
              <li>Mon–Fri, 9AM–6PM EST</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/18">
            © 2025 Talentrelo Immigration PR. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Legal Disclaimer"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[11px] text-white/18 hover:text-white/42 transition-colors duration-200"
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function TrustBand() {
  const publications = [
    "Forbes",
    "TechCrunch",
    "Bloomberg",
    "CNBC",
    "Wired",
    "The Wall Street Journal",
    "Inc. Magazine",
    "MIT Technology Review",
    "The New York Times",
    "Fast Company",
    "Business Insider",
    "Reuters",
  ];

  const doubled = [...publications, ...publications];

  return (
    <section className="border-y border-[#100F0E]/8 py-6 overflow-hidden bg-[#FAFAF8]">
      <p className="text-center text-[10px] font-medium text-[#100F0E]/28 tracking-[0.18em] uppercase mb-5 px-4">
        Our clients have been featured in
      </p>
      <div
        className="relative flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div
          className="flex shrink-0 gap-14 items-center"
          style={{ animation: "marquee 38s linear infinite" }}
        >
          {doubled.map((pub, i) => (
            <span
              key={i}
              className="text-[13px] font-medium text-[#100F0E]/22 whitespace-nowrap select-none tracking-tight"
            >
              {pub}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

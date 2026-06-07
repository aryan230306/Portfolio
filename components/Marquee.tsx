const ITEMS = [
  "Web Design",
  "Frontend Development",
  "UI / UX",
  "Responsive Sites",
  "Performance",
  "Branding",
];

export default function Marquee() {
  const seq = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-pause overflow-hidden border-y border-line bg-bg-soft py-6" aria-hidden>
      <div className="animate-marquee flex w-max items-center">
        {seq.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-7 font-display text-[clamp(1.4rem,3.5vw,2.4rem)] font-bold">{t}</span>
            <span className="text-[clamp(1rem,2vw,1.6rem)] text-violet">✶</span>
          </span>
        ))}
      </div>
    </div>
  );
}

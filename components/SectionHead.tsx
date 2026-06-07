import { Reveal } from "./Reveal";

export default function SectionHead({
  index,
  title,
  desc,
}: {
  index: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-14 max-w-3xl">
      <Reveal>
        <span className="mb-3 inline-block font-display text-sm tracking-[0.3em] text-teal">
          {index}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
          {title}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-lg text-muted">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHead from "./SectionHead";
import { Reveal } from "./Reveal";

export default function Production() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} id="work" className="container-px section-pad">
      <SectionHead
        index="04"
        title="Currently in production"
        desc="Fresh work is on the way — here's what I'm building right now."
      />

      <Reveal>
        <article
          data-cursor="pointer"
          className="group relative max-w-3xl overflow-hidden rounded-xl2 border border-line bg-surface p-8 transition-[transform,border-color] duration-500 ease-smooth hover:-translate-y-1.5 hover:border-violet/45 md:p-12"
        >
          <motion.div
            style={{ y: glowY }}
            className="pointer-events-none absolute -right-[10%] -top-[40%] h-[160%] w-3/5 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22),transparent_60%)]"
            aria-hidden
          />
          <div className="relative">
            <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.02] px-4 py-2 text-sm text-muted">
              <span className="animate-pulseDot h-2.5 w-2.5 rounded-full bg-teal shadow-[0_0_10px_#00e0c6]" />
              In progress
            </span>
            <h3 className="mb-3 font-display text-[clamp(1.5rem,4vw,2.4rem)]">
              Client website — in production
            </h3>
            <p className="mb-8 max-w-xl text-muted">
              I&apos;m currently designing and building a custom website for a client. Once it ships,
              it&apos;ll be the first piece showcased right here.
            </p>
            <div className="relative h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="animate-building absolute top-0 h-full w-[45%] rounded-full bg-grad" />
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

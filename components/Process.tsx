"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 55%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="container-px section-pad">
      <SectionHead
        index="03"
        title="How I work"
        desc="A clear, collaborative process — no surprises, just results."
      />

      <div ref={ref} className="relative pl-10 md:pl-16">
        {/* track */}
        <div className="absolute left-[14px] top-2 h-[calc(100%-1rem)] w-px bg-line md:left-[22px]" aria-hidden />
        <motion.div
          style={{ scaleY: lineScaleY }}
          className="absolute left-[14px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-grad shadow-[0_0_12px_rgba(124,92,255,0.6)] md:left-[22px]"
          aria-hidden
        />

        <div className="flex flex-col gap-12 md:gap-16">
          {PROCESS.map((step, i) => (
            <Step key={step.num} num={step.num} title={step.title} desc={step.desc} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Step({ num, title, desc, i }: { num: string; title: string; desc: string; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
      className="relative"
    >
      {/* node */}
      <span className="absolute -left-10 top-1.5 grid h-7 w-7 place-items-center rounded-full border border-line bg-bg md:-left-16">
        <span className="h-2.5 w-2.5 rounded-full bg-grad shadow-[0_0_10px_rgba(124,92,255,0.8)]" />
      </span>
      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
        <span className="font-display text-[clamp(1.6rem,4vw,2.4rem)] font-extrabold text-surface-2 [-webkit-text-stroke:1px_#9a9ab0]">
          {num}
        </span>
        <div>
          <h3 className="font-display text-[clamp(1.4rem,3vw,2rem)]">{title}</h3>
          <p className="mt-1.5 max-w-xl text-muted">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

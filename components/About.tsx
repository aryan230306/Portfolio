"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  };
  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section ref={sectionRef} id="about" className="container-px section-pad">
      <SectionHead index="01" title="About me" />

      <div className="grid items-start gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        {/* photo */}
        <Reveal className="mx-auto w-full max-w-[320px]">
          <motion.div style={{ y: photoY }} className="relative" onMouseMove={onTilt} onMouseLeave={resetTilt}>
            <div
              ref={tiltRef}
              className="relative aspect-[4/5] rounded-xl2 transition-transform duration-200 ease-smooth [transform-style:preserve-3d]"
            >
              <div className="avatar-bg grid h-full w-full place-items-center rounded-xl2 border border-line font-display text-[clamp(3rem,10vw,6rem)] font-extrabold tracking-wide text-white/90">
                AG
              </div>
              {/* rotating badge */}
              <div className="absolute -bottom-7 -right-7 grid h-28 w-28 animate-spinSlow place-items-center rounded-full border border-line bg-bg">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                  <defs>
                    <path id="cp" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text className="fill-muted [font-size:8.5px] [letter-spacing:1.2px]">
                    <textPath href="#cp">• AVAILABLE FOR WORK • OPEN TO COLLABORATE </textPath>
                  </text>
                </svg>
                <span className="animate-spinSlow text-2xl text-teal [animation-direction:reverse]">↗</span>
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* text */}
        <div>
          <Reveal>
            <p className="mb-6 font-display text-[clamp(1.3rem,2.8vw,1.9rem)] font-semibold leading-snug">
              I&apos;m an engineering student with an obsession for the web — the place where design,
              code and psychology collide.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mb-4 text-muted">
              What started as a curiosity turned into a craft. I help businesses, creators and
              startups get a website they&apos;re actually proud to share — one that loads fast,
              feels alive, and is built around <em className="not-italic text-teal">their</em> goals,
              not a template.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted">
              Every project I take on is custom. I learn the brand, map the user journey, and obsess
              over the small details — the hover, the timing, the rhythm — that make a site feel
              premium.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

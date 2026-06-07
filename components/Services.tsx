"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, type Service } from "@/lib/content";
import { Reveal } from "./Reveal";

/**
 * Desktop: the section pins and the card track scrolls horizontally as you
 * scroll vertically (GSAP ScrollTrigger). Mobile: cards stack vertically.
 */
export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative md:h-screen md:overflow-hidden">
      <div className="container-px section-pad md:flex md:h-full md:flex-col md:justify-center md:py-0">
        <div className="mb-10 max-w-3xl md:mb-12">
          <Reveal>
            <span className="mb-3 inline-block font-display text-sm tracking-[0.3em] text-teal">02</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
              What I do
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-lg text-muted">
              End-to-end — from the first wireframe to the live, polished site.
              <span className="ml-2 hidden text-teal md:inline">Scroll →</span>
            </p>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col gap-5 md:w-max md:flex-row md:gap-6 md:pr-[10vw]"
        >
          {SERVICES.map((s) => (
            <ServiceCard key={s.num} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      data-cursor="pointer"
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-xl2 border border-line bg-surface p-8 transition-[transform,border-color] duration-500 ease-smooth hover:-translate-y-1.5 hover:border-violet/50 md:w-[340px] md:shrink-0"
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(124,92,255,0.18), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative">
        <span className="absolute right-0 top-1 font-display text-sm tracking-[0.2em] text-muted">
          {service.num}
        </span>
        <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl border border-line bg-surface-2 text-2xl">
          {service.icon}
        </div>
        <h3 className="mb-2 font-display text-2xl">{service.title}</h3>
        <p className="mb-5 text-[0.95rem] text-muted">{service.desc}</p>
        <ul className="flex flex-col gap-1.5">
          {service.points.map((p) => (
            <li key={p} className="relative pl-5 text-sm text-muted before:absolute before:left-0 before:text-teal before:content-['→']">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

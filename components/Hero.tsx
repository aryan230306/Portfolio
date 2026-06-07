"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { SITE } from "@/lib/site";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const lineParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const lineChild: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: EASE } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const LINES = [
  { text: "I design &", grad: false },
  { text: "build websites", grad: true },
  { text: "that convert.", grad: false },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (document.documentElement.classList.contains("app-loaded")) {
      setLoaded(true);
      return;
    }
    const on = () => setLoaded(true);
    window.addEventListener("app:loaded", on);
    // safety: never wait forever
    const t = window.setTimeout(() => setLoaded(true), 4000);
    return () => {
      window.removeEventListener("app:loaded", on);
      window.clearTimeout(t);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="container-px relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-28"
    >
      {/* parallax orbs */}
      <div className="pointer-events-none absolute inset-0 -z-[1]" aria-hidden>
        <motion.div
          style={{ y: yOrb1 }}
          className="animate-floatY absolute -left-20 -top-28 h-[480px] w-[480px] rounded-full bg-violet/55 blur-[90px]"
        />
        <motion.div
          style={{ y: yOrb2 }}
          className="animate-floatY absolute -bottom-32 -right-16 h-[420px] w-[420px] rounded-full bg-teal/45 blur-[90px]"
        />
        <div className="absolute left-[55%] top-[40%] h-[360px] w-[360px] animate-floatY rounded-full bg-pink/30 blur-[100px]" />
      </div>

      <motion.div style={{ y: yContent, opacity }} className="max-w-5xl">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
          className="glass mb-7 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-sm text-muted"
        >
          <span className="animate-pulseDot h-2 w-2 rounded-full bg-teal shadow-[0_0_10px_#00e0c6]" />
          Available for freelance projects
        </motion.p>

        <motion.h1
          variants={lineParent}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
          className="font-display text-[clamp(2.6rem,9vw,6.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em]"
        >
          {LINES.map((l) => (
            <span key={l.text} className="mask-line">
              <motion.span
                variants={lineChild}
                className={l.grad ? "inline-block gradient-text" : "inline-block"}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
          className="mt-7 max-w-xl text-[clamp(1rem,2vw,1.25rem)] text-muted"
        >
          I&apos;m <strong className="text-ink">{SITE.name}</strong> — I design and develop fast,
          modern, custom websites for clients, tailored exactly to their brand and goals.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
          className="mt-9 flex flex-wrap gap-4"
        >
          <MagneticButton
            href="#work"
            className="rounded-full bg-grad bg-[length:200%_200%] px-6 py-3.5 font-semibold text-white transition-[background-position] hover:animate-gradShift"
          >
            <span>View my work</span>
            <Arrow />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="rounded-full border border-line bg-white/[0.02] px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-surface-2"
          >
            <span>Start a project</span>
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
          className="mt-10 flex flex-wrap gap-6 text-[0.92rem] text-muted"
        >
          <SocialLink href={SITE.github}>GitHub</SocialLink>
          <SocialLink href={SITE.linkedin}>LinkedIn</SocialLink>
          <SocialLink href={`mailto:${SITE.email}`}>Email</SocialLink>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.25em] text-muted">
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="animate-scrollLine absolute left-0 h-1/2 w-full bg-teal" />
        </span>
      </div>
    </section>
  );
}

function SocialLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      data-cursor="pointer"
      className="group relative text-muted transition-colors hover:text-ink"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-teal transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" className="transition-transform duration-300 group-hover:translate-x-1">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

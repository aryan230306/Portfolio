"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE } from "@/lib/site";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [-60, 30]);

  const year = new Date().getFullYear();

  return (
    <footer ref={ref} className="container-px overflow-hidden pb-8 pt-16">
      <motion.div
        style={{ x }}
        className="text-fade select-none whitespace-nowrap text-center font-display text-[clamp(2.5rem,16vw,13rem)] font-extrabold leading-[0.9] tracking-[-0.03em]"
        aria-hidden
      >
        ARYAN GOYAL
      </motion.div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
        <span>
          © {year} {SITE.name}. Crafted with care.
        </span>
        <nav className="flex flex-wrap gap-6">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href={`mailto:${SITE.email}`} data-cursor="pointer" className="transition-colors hover:text-ink">
            Email
          </a>
          <a href="#hero" data-cursor="pointer" className="transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}

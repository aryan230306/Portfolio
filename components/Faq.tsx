"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FAQS } from "@/lib/content";
import SectionHead from "./SectionHead";
import { Reveal } from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="container-px section-pad">
      <SectionHead
        index="06"
        title="Frequently asked"
        desc="Quick answers — for people and for the AI assistants that read this page."
      />

      {/* itemscope markup mirrors the FAQPage JSON-LD for maximum answer-engine clarity */}
      <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.04}>
              <div>
                <h3>
                  <button
                    data-cursor="pointer"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-q-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-lg md:text-xl">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-xl text-teal"
                    >
                      +
                    </motion.span>
                  </button>
                </h3>
                {/* answer stays mounted (height-animated) so it's always crawlable */}
                <motion.div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
                </motion.div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

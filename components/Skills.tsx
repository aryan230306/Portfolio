"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="container-px section-pad">
      <SectionHead index="05" title="Tools & tech" />
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
        className="flex flex-wrap gap-3"
      >
        {SKILLS.map((s) => (
          <motion.li
            key={s}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
            data-cursor="pointer"
            className="rounded-full border border-line bg-surface px-5 py-2.5 font-medium transition-all duration-300 ease-smooth hover:-translate-y-1 hover:-rotate-2 hover:border-transparent hover:bg-grad hover:text-white"
          >
            {s}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NAME = "ARYAN GOYAL";

/**
 * Full-screen intro. Counts to 100, then slides away and broadcasts
 * `app:loaded` so the hero can begin its reveal as the curtain lifts.
 */
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      setDone(true);
      document.documentElement.classList.add("app-loaded");
      window.dispatchEvent(new Event("app:loaded"));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPct(100);
      const t = window.setTimeout(finish, 200);
      return () => window.clearTimeout(t);
    }

    let p = 0;
    let timer = 0;
    const tick = () => {
      p += Math.random() * 16 + 6;
      if (p >= 100) {
        setPct(100);
        timer = window.setTimeout(finish, 380);
        return;
      }
      setPct(Math.floor(p));
      timer = window.setTimeout(tick, 110);
    };
    timer = window.setTimeout(tick, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[1000] grid place-items-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-[min(360px,80vw)] text-center">
            <div className="mb-6 flex flex-wrap justify-center font-display text-[clamp(1.6rem,7vw,3rem)] font-extrabold tracking-[0.12em]">
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 40, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded bg-line">
              <motion.div
                className="h-full rounded bg-grad"
                style={{ width: `${pct}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <div className="mt-3 text-sm tracking-[0.2em] text-muted">{pct}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

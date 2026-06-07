"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      // move focus into the drawer; close on Escape
      firstLinkRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
        burgerRef.current?.focus();
      };
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "container-px fixed inset-x-0 top-0 z-[400] flex items-center justify-between transition-all duration-500",
        scrolled ? "border-b border-line bg-bg/70 py-3 backdrop-blur-xl" : "py-5"
      )}
    >
      <a href="#hero" data-cursor="pointer" className="flex items-center gap-2.5 font-semibold">
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-grad font-display text-sm font-extrabold text-[#0a0a0f]">
          AG
        </span>
        <span className="text-[0.95rem] tracking-wide">{SITE.name}</span>
      </a>

      {/* desktop nav */}
      <nav className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            data-cursor="pointer"
            className="group relative text-[0.95rem] text-muted transition-colors hover:text-ink"
          >
            {l.label}
            <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-grad transition-all duration-300 ease-smooth group-hover:w-full" />
          </a>
        ))}
        <a
          href="#contact"
          data-cursor="pointer"
          className="rounded-full border border-line bg-surface px-4 py-2 text-[0.95rem] text-ink transition-colors hover:border-violet hover:bg-violet"
        >
          Let&apos;s talk
        </a>
      </nav>

      {/* burger */}
      <button
        ref={burgerRef}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-drawer"
        data-cursor="pointer"
        onClick={() => setOpen((v) => !v)}
        className="relative z-[401] flex h-6 w-8 flex-col justify-center gap-1.5 md:hidden"
      >
        <motion.span
          animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          className="block h-0.5 w-full rounded bg-ink"
        />
        <motion.span
          animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          className="block h-0.5 w-full rounded bg-ink"
        />
      </button>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[400] flex w-[min(78vw,320px)] flex-col justify-center gap-7 border-l border-line bg-bg-soft p-8 md:hidden"
          >
            {[...NAV_LINKS, { href: "#contact", label: "Let's talk" }].map((l, i) => (
              <a
                key={l.href}
                ref={i === 0 ? firstLinkRef : undefined}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl"
              >
                {l.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

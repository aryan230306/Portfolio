"use client";

import { useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { FORMSPREE_ENDPOINT, SITE } from "@/lib/site";
import { Reveal } from "./Reveal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
type Status = { kind: "idle" | "ok" | "err" | "sending"; msg: string };

const titleParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const lineChild: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle", msg: "" });
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") as string)?.trim() ?? "";
    const email = (data.get("email") as string)?.trim() ?? "";
    const message = (data.get("message") as string)?.trim() ?? "";
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || !message) {
      setStatus({ kind: "err", msg: "Please fill in every field with a valid email." });
      return;
    }

    setStatus({ kind: "sending", msg: "Sending…" });
    const first = name.split(" ")[0];

    // Fallback while Formspree isn't configured: open the visitor's email app.
    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      const subject = encodeURIComponent("New project enquiry from " + name);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "ok", msg: `Thanks, ${first}! Opening your email app to finish sending…` });
      form.reset();
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "ok", msg: `Thanks, ${first}! Your message is on its way — I'll reply within a day.` });
      form.reset();
    } catch {
      setStatus({ kind: "err", msg: `Hmm, that didn't go through. Email me directly at ${SITE.email}.` });
    }
  }

  const statusColor =
    status.kind === "ok" ? "text-teal" : status.kind === "err" ? "text-pink" : "text-muted";

  return (
    <section
      id="contact"
      className="container-px section-pad border-t border-line bg-bg-soft text-center"
    >
      <div className="mx-auto max-w-2xl">
        <span className="mb-3 inline-block font-display text-sm tracking-[0.3em] text-teal">07</span>
        <motion.h2
          variants={titleParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="font-display text-[clamp(2.4rem,8vw,5rem)] font-extrabold leading-none tracking-[-0.02em]"
        >
          <span className="mask-line">
            <motion.span variants={lineChild} className="inline-block">
              Let&apos;s build
            </motion.span>
          </span>
          <span className="mask-line">
            <motion.span variants={lineChild} className="inline-block gradient-text">
              something great.
            </motion.span>
          </span>
        </motion.h2>

        <Reveal>
          <p className="mb-10 mt-4 text-lg text-muted">
            Have a project in mind? Tell me about it — I reply within a day.
          </p>
        </Reveal>

        <Reveal>
          <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4 text-left sm:grid-cols-2">
            <input type="hidden" name="_subject" value="New project enquiry from your portfolio" />
            <Field id="name" label="Your name" />
            <Field id="email" label="Email" type="email" />
            <Field id="message" label="Tell me about your project" textarea />

            <button
              type="submit"
              data-cursor="pointer"
              disabled={status.kind === "sending"}
              className="group col-span-full mx-auto mt-1 inline-flex items-center gap-2 rounded-full bg-grad bg-[length:200%_200%] px-7 py-3.5 font-semibold text-white transition-[background-position] hover:animate-gradShift disabled:opacity-60"
            >
              <span>{status.kind === "sending" ? "Sending…" : "Send message"}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <p
              className={`col-span-full min-h-[1.2rem] text-center text-[0.95rem] ${statusColor}`}
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {status.msg}
            </p>
          </form>
        </Reveal>

        <Reveal>
          <a
            href={`mailto:${SITE.email}`}
            data-cursor="pointer"
            className="group relative mt-8 inline-block font-display text-[clamp(1.1rem,3vw,1.6rem)]"
          >
            {SITE.email}
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-right scale-x-0 bg-grad transition-transform duration-500 ease-smooth group-hover:origin-left group-hover:scale-x-100" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  textarea = false,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  const base =
    "peer w-full rounded-xl border border-line bg-surface px-4 pb-2.5 pt-6 text-base text-ink outline-none transition-colors focus:border-violet focus:bg-surface-2 placeholder-transparent";
  return (
    <div className={`relative ${textarea ? "sm:col-span-2" : ""}`}>
      {textarea ? (
        <textarea id={id} name={id} rows={4} required placeholder={label} data-cursor="text" className={`${base} resize-none`} />
      ) : (
        <input id={id} name={id} type={type} required placeholder={label} data-cursor="text" className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[0.72rem] text-teal transition-all duration-200 ease-smooth peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-[0.72rem] peer-focus:text-teal"
      >
        {label}
      </label>
    </div>
  );
}

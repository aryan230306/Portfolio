// ============================================================
// Page content — single source of truth, also reused to build
// JSON-LD structured data (so visible content === schema, which
// search engines and AI answer engines reward).
// ============================================================

export type Service = {
  num: string;
  icon: string;
  title: string;
  desc: string;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    num: "01",
    icon: "✎",
    title: "Web Design",
    desc: "Distinctive, on-brand interfaces designed from scratch around your identity and audience.",
    points: ["UI / UX design", "Wireframes & prototypes", "Design systems"],
  },
  {
    num: "02",
    icon: "⚡",
    title: "Development",
    desc: "Hand-coded, blazing-fast websites that look flawless on every device and rank well.",
    points: ["Responsive build", "Animations & interaction", "SEO-ready & fast"],
  },
  {
    num: "03",
    icon: "◎",
    title: "Branding",
    desc: "The visual language — color, type and motion — that makes your business unmistakable.",
    points: ["Visual identity", "Logo & assets", "Brand guidelines"],
  },
  {
    num: "04",
    icon: "⟳",
    title: "Care & Growth",
    desc: "Ongoing support, updates and improvements so your site keeps performing after launch.",
    points: ["Maintenance", "Analytics & tweaks", "New features"],
  },
];

export type Step = { num: string; title: string; desc: string };

export const PROCESS: Step[] = [
  {
    num: "01",
    title: "Discover",
    desc: "We talk through your goals, audience and brand. I research and define exactly what success looks like.",
  },
  {
    num: "02",
    title: "Design",
    desc: "I craft a custom design tailored to you — layout, motion and feel — and refine it together until it's right.",
  },
  {
    num: "03",
    title: "Develop",
    desc: "I build it by hand: clean code, smooth animations, responsive on every screen, and optimized to load fast.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "We launch. I hand over a polished site, walk you through it, and stay on call for whatever comes next.",
  },
];

export const SKILLS: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Three.js",
  "Node.js",
  "HTML5",
  "CSS3",
  "Figma",
  "Git",
  "SEO",
];

export type Faq = { q: string; a: string };

// Visible FAQ + FAQPage schema (AEO/answer-engine optimization).
export const FAQS: Faq[] = [
  {
    q: "Who is Aryan Goyal?",
    a: "Aryan Goyal is a web designer and developer and an engineering student. He designs and builds fast, modern, fully custom websites for clients — from landing pages to complete business sites.",
  },
  {
    q: "What services does Aryan Goyal offer?",
    a: "Aryan offers custom web design, frontend development, branding, and ongoing website care. Every project is built from scratch with responsive layouts, smooth animation, and SEO-ready performance.",
  },
  {
    q: "What technologies does Aryan use?",
    a: "Aryan builds with TypeScript, React and Next.js, styled with Tailwind CSS, and animated with Framer Motion and GSAP. Sites are server-rendered for strong SEO and fast load times.",
  },
  {
    q: "How can I hire Aryan Goyal for a project?",
    a: "Use the contact form on this site or email aryan.goyal20200@gmail.com with a short description of your project. Aryan typically replies within a day to discuss scope, timeline and budget.",
  },
  {
    q: "How long does a custom website take to build?",
    a: "Most custom sites take two to four weeks depending on scope and the number of pages. Aryan shares a clear timeline during the discovery stage so there are no surprises.",
  },
];

// ============================================================
// Single source of truth for site-wide constants.
// Change NEXT_PUBLIC_SITE_URL (env) to your real domain in production.
// ============================================================

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryangoyal.dev",
  name: "Aryan Goyal",
  firstName: "Aryan",
  role: "Web Designer & Developer",
  title: "Aryan Goyal — Web Designer & Developer",
  tagline: "I design & build websites that convert.",
  description:
    "Aryan Goyal is a web designer and developer who builds fast, modern, custom websites for clients — tailored to each brand's goals, with premium design and smooth, hand-crafted motion.",
  email: "aryan.goyal20200@gmail.com",
  github: "https://github.com/aryan230306",
  githubHandle: "aryan230306",
  linkedin: "https://www.linkedin.com/in/aryan-23-goyal/",
  locale: "en_US",
  location: "India",
  keywords: [
    "Aryan Goyal",
    "web designer",
    "web developer",
    "freelance web developer",
    "custom websites",
    "frontend developer",
    "portfolio",
    "Next.js developer",
    "React developer",
    "UI UX designer",
    "landing page design",
    "website for business",
    "hire web developer",
  ],
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#faq", label: "FAQ" },
] as const;

// Formspree endpoint for receiving contact submissions in your inbox.
// 1) Sign up at https://formspree.io with aryan.goyal20200@gmail.com
// 2) Create a form, copy the endpoint (e.g. https://formspree.io/f/abcdwxyz)
// 3) Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in a .env.local file, or paste below.
// Until configured, the form falls back to opening the visitor's email app.
export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "https://formspree.io/f/YOUR_FORM_ID";

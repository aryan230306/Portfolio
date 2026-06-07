// ============================================================
// JSON-LD structured data — powers rich results (SEO), entity
// understanding for AI answer engines (GEO/AEO), and FAQ rich
// snippets. Injected as <script type="application/ld+json"> in
// the root layout.
// ============================================================

import { SITE } from "./site";
import { FAQS, SERVICES } from "./content";

export function buildStructuredData() {
  const personId = `${SITE.url}/#aryan`;
  const siteId = `${SITE.url}/#website`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: SITE.name,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.role,
    description: SITE.description,
    image: `${SITE.url}/opengraph-image`,
    sameAs: [SITE.github, SITE.linkedin],
    knowsAbout: [
      "Web Design",
      "Web Development",
      "Frontend Development",
      "UI/UX Design",
      "Next.js",
      "React",
      "TypeScript",
      "SEO",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.location,
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": siteId,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };

  const professionalService = {
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#service`,
    name: `${SITE.name} — Web Design & Development`,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image`,
    email: `mailto:${SITE.email}`,
    priceRange: "$$",
    areaServed: "Worldwide",
    provider: { "@id": personId },
    founder: { "@id": personId },
    sameAs: [SITE.github, SITE.linkedin],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.desc,
        },
      })),
    },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, professionalService, faqPage],
  };
}

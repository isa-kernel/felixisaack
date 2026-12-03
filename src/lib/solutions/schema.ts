import { LAST_UPDATED, type Solution } from "./solutions";

// If your site-config.ts already exports a URL, import it here instead.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://felixisaack.com").replace(/\/$/, "");
export const PERSON = { name: "Felix Isaack", jobTitle: "Software Engineer" };

const provider = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: PERSON.name,
  jobTitle: PERSON.jobTitle,
  url: SITE_URL,
};

export const solutionUrl = (slug: string) => `${SITE_URL}/solutions/${slug}`;

export function serviceSchema(s: Solution) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${solutionUrl(s.slug)}#service`,
    name: s.name,
    description: s.answer,
    url: solutionUrl(s.slug),
    serviceType: s.name,
    areaServed: "Worldwide",
    provider,
    dateModified: LAST_UPDATED,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        minPrice: s.startingPrice,
      },
      availability: "https://schema.org/InStock",
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function itemListSchema(solutions: Solution[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Software solutions and website development",
    itemListElement: solutions.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: solutionUrl(s.slug),
      name: s.name,
    })),
  };
}
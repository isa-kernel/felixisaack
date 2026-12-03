import { SOLUTIONS } from "@/lib/solutions/solutions";
import { ORG_ID, PERSON_ID, SAME_AS, SITE_URL, SKILLS, personSchema, websiteSchema } from "./identity";

const businessSchema = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Felix Isaack, Software Engineer",
  alternateName: "Felix Isaack Software Development",
  description:
    "Affordable, reliable full-stack software engineer building custom web applications, mobile apps, desktop apps, ERP, CRM and industry websites for startups and businesses worldwide. Fixed quotes, weekly milestones, remote delivery.",
  url: SITE_URL,
  founder: { "@id": PERSON_ID },
  areaServed: "Worldwide",
  availableLanguage: ["English", "Swahili"],
  address: { "@type": "PostalAddress", addressCountry: "KE" },
  priceRange: "$500 - $3,500+",
  knowsAbout: SKILLS,
  serviceType: [
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "Desktop Application Development",
    "MVP Development",
    "Software Consulting",
    "ERP Development",
    "CRM Development",
    "E-commerce Website Development",
  ],
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software solutions and websites",
    itemListElement: SOLUTIONS.map((s) => ({
      "@type": "Offer",
      priceCurrency: "USD",
      price: s.startingPrice,
      itemOffered: {
        "@type": "Service",
        name: s.name,
        url: `${SITE_URL}/solutions/${s.slug}`,
      },
    })),
  },
};

// Render this ONCE, in src/app/layout.tsx.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [personSchema, businessSchema, websiteSchema],
};
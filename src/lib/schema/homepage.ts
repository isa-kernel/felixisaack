import { ORG_ID, SITE_ID, SITE_URL } from "./identity";

// Render this only on the homepage (src/app/page.tsx).
export const homepageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: "Felix Isaack | Affordable Full-Stack Software Engineer for Hire",
  description:
    "Hire an affordable, experienced full-stack software engineer for web apps, mobile apps, ERP, CRM and business websites. Fixed quotes, remote delivery worldwide.",
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
  inLanguage: "en",
};
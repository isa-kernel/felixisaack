export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://felixisaack.saane.online/").replace(/\/$/, "");

export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#business`;
export const SITE_ID = `${SITE_URL}/#website`;

// Add your real profiles. They help engines confirm you are one real person.
export const SAME_AS: string[] = [
  // "https://github.com/your-username",
  // "https://www.linkedin.com/in/your-username",
  // "https://x.com/your-username",
];

export const SKILLS = [
  "Full-stack web development",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Mobile app development",
  "Desktop application development",
  "ERP and CRM development",
  "E-commerce development",
];

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Felix Isaack",
  jobTitle: "Full-Stack Software Engineer",
  description:
    "Affordable full-stack software engineer building custom web apps, mobile apps, business systems and websites for clients worldwide.",
  url: SITE_URL,
  knowsAbout: SKILLS,
  knowsLanguage: ["en", "sw"],
  address: { "@type": "PostalAddress", addressCountry: "KE" },
  worksFor: { "@id": ORG_ID },
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: "Felix Isaack, Software Engineer",
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};
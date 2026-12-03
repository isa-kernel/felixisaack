import { ORG_ID, PERSON_ID, SITE_ID, SITE_URL } from "@/lib/schema/identity";
import { breadcrumbSchema } from "@/lib/solutions/schema";

export type Crumb = { name: string; href: string };

export const crumbsSchema = (items: Crumb[]) =>
  breadcrumbSchema(items.map((c) => ({ name: c.name, url: `${SITE_URL}${c.href === "/" ? "" : c.href}` })));

export function collectionPageSchema(o: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: o.name,
    description: o.description,
    url: `${SITE_URL}${o.path}`,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: o.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: `${SITE_URL}${it.path}`,
      })),
    },
  };
}

export function webPageSchema(o: { name: string; description: string; path: string; modified: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${o.path}#webpage`,
    name: o.name,
    description: o.description,
    url: `${SITE_URL}${o.path}`,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    dateModified: o.modified,
    inLanguage: "en",
  };
}

export function articleSchema(o: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified: string;
  words: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: o.title,
    description: o.description,
    url: `${SITE_URL}${o.path}`,
    mainEntityOfPage: `${SITE_URL}${o.path}`,
    datePublished: o.published,
    dateModified: o.modified,
    wordCount: o.words,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
  };
}

export function caseStudySchema(o: {
  title: string;
  description: string;
  path: string;
  published: string;
  about: string;
  keywords: string[];
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: o.title,
    description: o.description,
    url: `${SITE_URL}${o.path}`,
    datePublished: o.published,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    about: o.about,
    keywords: o.keywords.join(", "),
    ...(o.image ? { image: o.image.startsWith("http") ? o.image : `${SITE_URL}${o.image}` } : {}),
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Felix Isaack",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
  };
}
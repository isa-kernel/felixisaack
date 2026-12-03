import { ORG_ID, PERSON_ID, SITE_URL } from "@/lib/schema/identity";
import { LAST_UPDATED } from "@/lib/solutions/solutions";
import type { Service } from "./services";

export const serviceUrl = (slug: string) => `${SITE_URL}/services/${slug}`;

export function servicePageSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl(s.slug)}#service`,
    name: s.name,
    description: s.answer,
    url: serviceUrl(s.slug),
    serviceType: s.name,
    areaServed: "Worldwide",
    provider: { "@id": ORG_ID },
    brand: { "@id": PERSON_ID },
    dateModified: LAST_UPDATED,
    offers: {
      "@type": "Offer",
      description: "Free custom quote. Fixed price tailored to your budget.",
      url: `${SITE_URL}/contact?topic=${s.slug}`,
      availability: "https://schema.org/InStock",
    },
  };
}
import type { MetadataRoute } from "next";
import { SOLUTIONS, LAST_UPDATED } from "@/lib/solutions/solutions";
import { SERVICES } from "@/lib/services/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { POSTS } from "@/lib/content/posts";
import { SITE_URL } from "@/lib/schema/identity";

const STATIC = ["", "/services", "/solutions", "/industries", "/case-studies", "/blog", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, date: string, priority: number, freq: "weekly" | "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(date),
    changeFrequency: freq,
    priority,
  });

  return [
    ...STATIC.map((p) => entry(p, LAST_UPDATED, p === "" ? 1 : 0.8, "monthly")),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, LAST_UPDATED, 0.9, "monthly")),
    ...SOLUTIONS.map((s) => entry(`/solutions/${s.slug}`, LAST_UPDATED, 0.9, "monthly")),
    ...INDUSTRIES.map((i) => entry(`/industries/${i.slug}`, LAST_UPDATED, 0.8, "monthly")),
    ...CASE_STUDIES.map((c) => entry(`/case-studies/${c.slug}`, c.date, 0.7, "monthly")),
    ...POSTS.map((p) => entry(`/blog/${p.slug}`, p.modified, 0.7, "weekly")),
  ];
}
import { SOLUTIONS } from "@/lib/solutions/solutions";
import { SERVICES } from "@/lib/services/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { POSTS } from "@/lib/content/posts";
import { SITE_URL } from "@/lib/schema/identity";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE_URL}${p}`;
  const body = [
    "# Felix Isaack",
    "",
    "> Affordable full-stack software engineer in Kenya building custom business software, apps and industry websites for clients worldwide. Free custom quotes in USD tailored to your budget, remote delivery.",
    "",
    "## About",
    `- [About Felix Isaack](${u("/about")}): Who he is, how he works and the technologies he uses.`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Solutions",
    ...SOLUTIONS.map((s) => `- [${s.name}](${u(`/solutions/${s.slug}`)}): ${s.summary}`),
    "",
    "## Industries",
    ...INDUSTRIES.map((i) => `- [${i.name}](${u(`/industries/${i.slug}`)}): ${i.summary}`),
    "",
    "## Case studies",
    ...CASE_STUDIES.map((c) => `- [${c.title}](${u(`/case-studies/${c.slug}`)}): ${c.summary}`),
    "",
    "## Guides",
    ...POSTS.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Contact",
    `- [Contact](${u("/contact")}): Free custom quote, reply within 24 hours.`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
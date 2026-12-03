import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import CtaBand from "@/components/content/CtaBand";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { collectionPageSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { getSolution } from "@/lib/solutions/solutions";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

const TITLE = "Case Studies and Demo Projects | Felix Isaack";
const DESCRIPTION =
  "Explore demo projects and case studies of custom software and websites by Felix Isaack: car dealer, restaurant, church and POS systems.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/case-studies" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/case-studies`, type: "website" },
};

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "Case studies", href: "/case-studies" }];

export default function CaseStudiesPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Case studies",
            description: DESCRIPTION,
            path: "/case-studies",
            items: CASE_STUDIES.map((c) => ({ name: c.title, path: `/case-studies/${c.slug}` })),
          }),
          crumbsSchema(CRUMBS),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Case studies</p>
          <h1 className={styles.title}>Projects that show how I build</h1>
          <p className={styles.answer}>
            These case studies show how I approach real business problems: the challenge, the build and what each
            solution includes. Projects marked as demos are built to showcase a solution with sample content.
          </p>
        </header>

        <ul className={styles.grid}>
          {CASE_STUDIES.map((c) => {
            const s = getSolution(c.solution);
            return (
              <li key={c.slug} className={styles.card} style={{ ["--accent" as string]: s?.accent }}>
                <Link href={`/case-studies/${c.slug}`} className={styles.cardLink}>
                  <span className={styles.badge}>{c.status === "demo" ? "Demo project" : "Client project"}</span>
                  {s && <span className={styles.iconBox}><SolutionIcon name={s.icon} size={24} /></span>}
                  <h2 className={styles.cardTitle}>{c.title}</h2>
                  <p className={styles.cardText}>{c.summary}</p>
                  <span className={styles.meta}>{c.stack.join(" · ")}</span>
                  <span className={styles.more}>Read case study →</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <CtaBand title="Want a project like this?" />
      </div>
    </main>
  );
}
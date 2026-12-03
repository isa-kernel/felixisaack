import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { SOLUTIONS, LAST_UPDATED, PRICING_NOTE, formatUSD, type Solution } from "@/lib/solutions/solutions";
import { SITE_URL, breadcrumbSchema, faqSchema, itemListSchema } from "@/lib/solutions/schema";
import styles from "./page.module.css";

const minPrice = formatUSD(Math.min(...SOLUTIONS.map((s) => s.startingPrice)));
const systemsMin = formatUSD(Math.min(...SOLUTIONS.filter((s) => s.group === "systems").map((s) => s.startingPrice)));

const TITLE = "Affordable Custom Software & Website Development | CRM, ERP, POS, E-commerce";
const DESCRIPTION = `Affordable custom CRM, ERP, HR, inventory and POS software plus e-commerce, car dealer, church and restaurant websites. Built by Felix Isaack for clients worldwide, from ${minPrice}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/solutions" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/solutions`, type: "website" },
};

const FAQS = [
  {
    question: "What kinds of software and websites do you build?",
    answer:
      "I build custom business systems (CRM, ERP, HR, inventory and point of sale) and industry websites for e-commerce stores, car dealers, churches and restaurants.",
  },
  {
    question: "Can business systems work separately or together?",
    answer:
      "Both. Each system, such as CRM, HR, inventory or POS, works on its own. They share one login and database, so you can combine them later into a full ERP without rebuilding.",
  },
  {
    question: "Do you work with clients outside Kenya?",
    answer:
      "Yes. I work remotely with clients worldwide, communicate in English, invoice in USD and deliver in clear weekly milestones.",
  },
  {
    question: "How much does custom software cost?",
    answer: `Industry websites start from ${minPrice} and custom business systems from ${systemsMin}. ${PRICING_NOTE}.`,
  },
];

export default function SolutionsPage() {
  const systems = SOLUTIONS.filter((s) => s.group === "systems");
  const websites = SOLUTIONS.filter((s) => s.group === "websites");

  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          itemListSchema(SOLUTIONS),
          faqSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Solutions", url: `${SITE_URL}/solutions` },
          ]),
        ]}
      />

      <div className={styles.wrap}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Solutions</p>
          <h1 className={styles.title}>Affordable custom software and websites for growing businesses</h1>
          <p className={styles.answer}>
            I am Felix Isaack, a full-stack software engineer who builds custom business systems (CRM, ERP, HR,
            inventory and point of sale) and fast websites for e-commerce stores, car dealers, churches and
            restaurants. Projects start from {minPrice}, launch in 2 weeks to 5 months, and come with a fixed quote.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primary}>Get a fixed quote</Link>
            <a href="#systems" className={styles.secondary}>Browse solutions</a>
          </div>
        </header>

        <section id="systems" aria-labelledby="systems-h">
          <h2 id="systems-h" className={styles.h2}>Business systems</h2>
          <p className={styles.lead}>Use one on its own, or combine them into a full ERP.</p>
          <ul className={styles.grid}>
            {systems.map((s) => <Card key={s.slug} s={s} />)}
          </ul>
        </section>

        <section id="websites" aria-labelledby="websites-h">
          <h2 id="websites-h" className={styles.h2}>Industry websites</h2>
          <p className={styles.lead}>Websites designed for how your customers actually buy.</p>
          <ul className={styles.grid}>
            {websites.map((s) => <Card key={s.slug} s={s} />)}
          </ul>
        </section>

        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className={styles.h2}>Frequently asked questions</h2>
          <div className={styles.faq}>
            {FAQS.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
          <p className={styles.updated}>
            Last updated <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
          </p>
        </section>
      </div>
    </main>
  );
}

function Card({ s }: { s: Solution }) {
  return (
    <li className={styles.card} style={{ ["--accent" as string]: s.accent }}>
      <Link href={`/solutions/${s.slug}`} className={styles.cardLink}>
        <span className={styles.icon}><SolutionIcon name={s.icon} size={26} /></span>
        <h3 className={styles.cardTitle}>{s.name}</h3>
        <p className={styles.cardText}>{s.summary}</p>
        <span className={styles.meta}>From {formatUSD(s.startingPrice)} · {s.timeline}</span>
        <span className={styles.more}>View solution →</span>
      </Link>
    </li>
  );
}
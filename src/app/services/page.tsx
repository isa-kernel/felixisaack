import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import ServiceIcon from "@/components/services/ServiceIcon";
import { SERVICES } from "@/lib/services/services";
import { collectionPageSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { formatUSD, LAST_UPDATED } from "@/lib/solutions/solutions";
import { formatDate } from "@/lib/content/utils";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

const minPrice = formatUSD(Math.min(...SERVICES.map((s) => s.startingPrice)));
const TITLE = "Software Development Services | Web, Mobile, Desktop, MVP and Consulting";
const DESCRIPTION = `Affordable web app, mobile app, desktop app and MVP development plus software consulting by Felix Isaack. Fixed quotes from ${minPrice}, remote delivery worldwide.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/services`, type: "website" },
};

const FAQS = [
  {
    question: "What software development services do you offer?",
    answer:
      "I offer web application development, mobile app development, desktop application development, MVP development and custom software consulting. Ready-made starting points for CRM, ERP, POS and industry websites are listed under Solutions.",
  },
  {
    question: "How do I choose the right service?",
    answer:
      "Choose a web app for the fastest and cheapest reach across any device, a mobile app when you need push notifications or a store presence, a desktop app when you need offline use or hardware, an MVP to test an idea, and consulting when you need a plan before you build.",
  },
  {
    question: "How much do your services cost?",
    answer: `Starting prices are ${SERVICES.map((s) => `${s.name.toLowerCase()} from ${formatUSD(s.startingPrice)}`).join(", ")}. Every project has a fixed quote in writing.`,
  },
  {
    question: "Do you work with clients outside Kenya?",
    answer:
      "Yes. I work remotely with clients worldwide, communicate in English, invoice in USD and deliver in weekly milestones.",
  },
];

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "Services", href: "/services" }];

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Software development services",
            description: DESCRIPTION,
            path: "/services",
            items: SERVICES.map((s) => ({ name: s.name, path: `/services/${s.slug}` })),
          }),
          faqSchema(FAQS),
          crumbsSchema(CRUMBS),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />

        <header className={styles.hero}>
          <p className={styles.eyebrow}>Services</p>
          <h1 className={styles.title}>Affordable software development, from idea to launch</h1>
          <p className={styles.answer}>
            I am Felix Isaack, a full-stack software engineer. I build web applications, mobile apps, desktop
            software and MVPs, and I give clear consulting before you spend. Services start from {minPrice}, come with
            a fixed quote and are delivered remotely worldwide.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primary}>Get a fixed quote</Link>
            <a href="#compare" className={styles.secondary}>Compare services</a>
          </div>
          <p className={styles.byline}>
            By <strong>Felix Isaack</strong> · Updated <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
          </p>
        </header>

        <section aria-labelledby="list-h">
          <h2 id="list-h" className={styles.h2}>What can I build for you?</h2>
          <ul className={`${styles.grid} ${styles.grid3}`}>
            {SERVICES.map((s) => (
              <li key={s.slug} className={styles.card} style={{ ["--accent" as string]: s.accent }}>
                <Link href={`/services/${s.slug}`} className={styles.cardLink}>
                  <span className={styles.iconBox}><ServiceIcon name={s.icon} size={26} /></span>
                  <h3 className={styles.cardTitle}>{s.name}</h3>
                  <p className={styles.cardText}>{s.summary}</p>
                  <span className={styles.meta}>From {formatUSD(s.startingPrice)} · {s.timeline}</span>
                  <span className={styles.more}>View service →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="compare" aria-labelledby="compare-h">
          <h2 id="compare-h" className={styles.h2}>Which service do I need?</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Best for</th>
                  <th scope="col">From</th>
                  <th scope="col">Timeline</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row"><Link href={`/services/${s.slug}`}>{s.name}</Link></th>
                    <td>{s.bestFor}</td>
                    <td>{formatUSD(s.startingPrice)}</td>
                    <td>{s.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Need CRM, ERP, POS or an industry website? See the ready-made <Link href="/solutions">solutions</Link>, which
            start from lower prices because the foundations are reusable.
          </p>
        </section>

        <FaqList faqs={FAQS} />
        <CtaBand
          title="Not sure which service you need?"
          text="Tell me your goal. I will recommend the simplest option and quote it in writing."
          href="/contact?topic=custom-software-consulting"
        />
      </div>
    </main>
  );
}
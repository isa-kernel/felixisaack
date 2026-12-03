import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { INDUSTRIES } from "@/lib/content/industries";
import { collectionPageSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

const TITLE = "Software and Websites by Industry | Retail, Restaurants, Dealerships, Churches";
const DESCRIPTION =
  "Affordable custom software and websites for retail, restaurants, car dealerships, churches, wholesale and schools. Built by Felix Isaack for clients worldwide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/industries" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/industries`, type: "website" },
};

const FAQS = [
  {
    question: "Which industries do you build software for?",
    answer:
      "I build software and websites for retail and e-commerce, restaurants, car dealerships, churches and nonprofits, wholesale and distribution, and schools. If your industry is not listed, custom software consulting covers it.",
  },
  {
    question: "Do you need industry experience to build my software?",
    answer:
      "I start every project with a discovery call to learn your workflow, then build around it. Industry pages show the problems each sector commonly faces and the solutions that fit.",
  },
];

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }];

export default function IndustriesPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Industries served",
            description: DESCRIPTION,
            path: "/industries",
            items: INDUSTRIES.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
          }),
          faqSchema(FAQS),
          crumbsSchema(CRUMBS),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Industries</p>
          <h1 className={styles.title}>Affordable software and websites for your industry</h1>
          <p className={styles.answer}>
            I am Felix Isaack, a full-stack software engineer. I build custom systems and websites for retail
            shops, restaurants, car dealerships, churches, wholesalers and schools. Pick your industry to see the
            problems I solve, the solutions that fit and what they cost.
          </p>
        </header>

        <ul className={`${styles.grid} ${styles.grid3}`}>
          {INDUSTRIES.map((i) => (
            <li key={i.slug} className={styles.card} style={{ ["--accent" as string]: i.accent }}>
              <Link href={`/industries/${i.slug}`} className={styles.cardLink}>
                <span className={styles.iconBox}><SolutionIcon name={i.icon} size={26} /></span>
                <h2 className={styles.cardTitle}>{i.name}</h2>
                <p className={styles.cardText}>{i.summary}</p>
                <span className={styles.meta}>{i.solutions.length} matching solutions</span>
                <span className={styles.more}>See solutions →</span>
              </Link>
            </li>
          ))}
        </ul>

        <FaqList faqs={FAQS} />
        <CtaBand title="Do not see your industry?" text="Custom software works for any workflow. Describe yours and I will reply with a fixed quote." />
      </div>
    </main>
  );
}
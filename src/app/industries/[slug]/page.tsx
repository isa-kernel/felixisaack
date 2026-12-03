import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { INDUSTRIES, getIndustry } from "@/lib/content/industries";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { crumbsSchema, webPageSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { LAST_UPDATED, PRICING_NOTE, formatUSD, getSolution } from "@/lib/solutions/solutions";
import { SITE_URL } from "@/lib/schema/identity";
import { formatDate } from "@/lib/content/utils";
import styles from "@/styles/content.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ slug: i.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) return {};
  const title = `${i.name} Software and Websites | Felix Isaack`;
  return {
    title,
    description: i.answer.slice(0, 158),
    keywords: i.keywords,
    alternates: { canonical: `/industries/${i.slug}` },
    openGraph: { title, description: i.summary, url: `${SITE_URL}/industries/${i.slug}`, type: "website" },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const i = getIndustry(slug);
  if (!i) notFound();

  const path = `/industries/${i.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
    { name: i.name, href: path },
  ];
  const fit = i.solutions
    .map((s) => ({ ...s, solution: getSolution(s.slug) }))
    .filter((s): s is typeof s & { solution: NonNullable<typeof s.solution> } => Boolean(s.solution));
  const cases = CASE_STUDIES.filter((c) => c.industry === i.slug);

  return (
    <main className={styles.page} style={{ ["--accent" as string]: i.accent }}>
      <JsonLd
        data={[
          webPageSchema({ name: i.headline, description: i.answer, path, modified: LAST_UPDATED }),
          faqSchema(i.faqs),
          crumbsSchema(crumbs),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={crumbs} />

        <header className={styles.hero}>
          <p className={styles.eyebrow}><SolutionIcon name={i.icon} size={18} /> {i.name}</p>
          <h1 className={styles.title}>{i.headline}</h1>
          <p className={styles.answer}>{i.answer}</p>
          <div className={styles.actions}>
            <Link href={`/contact?topic=${fit[0]?.slug ?? ""}`} className={styles.primary}>Get a fixed quote</Link>
            <a href="#solutions" className={styles.secondary}>See matching solutions</a>
          </div>
          <p className={styles.byline}>
            By <strong>Felix Isaack</strong>, software engineer · Updated{" "}
            <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
          </p>
        </header>

        <section aria-labelledby="pain-h">
          <h2 id="pain-h" className={styles.h2}>What problems do {i.name.toLowerCase()} businesses face?</h2>
          <ul className={styles.pains}>
            {i.painPoints.map((p) => (
              <li key={p.title} className={styles.pain}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="solutions" aria-labelledby="sol-h">
          <h2 id="sol-h" className={styles.h2}>Which solutions fit {i.name.toLowerCase()}?</h2>
          <p className={styles.lead}>{PRICING_NOTE}. Use one on its own or combine them later.</p>
          <ul className={styles.grid}>
            {fit.map(({ solution: s, why }) => (
              <li key={s.slug} className={styles.card} style={{ ["--accent" as string]: s.accent }}>
                <Link href={`/solutions/${s.slug}`} className={styles.cardLink}>
                  <span className={styles.iconBox}><SolutionIcon name={s.icon} size={24} /></span>
                  <h3 className={styles.cardTitle}>{s.name}</h3>
                  <p className={styles.cardText}>{why}</p>
                  <span className={styles.meta}>From {formatUSD(s.startingPrice)} · {s.timeline}</span>
                  <span className={styles.more}>View solution →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {cases.length > 0 && (
          <section aria-labelledby="work-h">
            <h2 id="work-h" className={styles.h2}>Can I see an example for {i.name.toLowerCase()}?</h2>
            <ul className={styles.chips}>
              {cases.map((c) => (
                <li key={c.slug}><Link href={`/case-studies/${c.slug}`}>{c.title}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <FaqList faqs={i.faqs} />
        <CtaBand title={`Ready to improve your ${i.name.toLowerCase()} business?`} href={`/contact?topic=${fit[0]?.slug ?? ""}`} />
      </div>
    </main>
  );
}
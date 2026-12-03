import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import ServiceIcon from "@/components/services/ServiceIcon";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { SERVICES, PROCESS, getService, getServices } from "@/lib/services/services";
import { servicePageSchema, serviceUrl } from "@/lib/services/schema";
import { crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { LAST_UPDATED, PRICING_NOTE, formatUSD, getMany } from "@/lib/solutions/solutions";
import { formatDate } from "@/lib/content/utils";
import styles from "@/styles/content.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = `${s.name} | From ${formatUSD(s.startingPrice)} | Felix Isaack`;
  return {
    title,
    description: s.answer.slice(0, 158),
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title, description: s.summary, url: serviceUrl(s.slug), type: "website" },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: s.name, href: path },
  ];
  const lower = s.name.toLowerCase();
  const fit = getMany(s.solutions);
  const related = getServices(s.related);
  const contactHref = `/contact?topic=${s.slug}`;

  return (
    <main className={styles.page} style={{ ["--accent" as string]: s.accent }}>
      <JsonLd data={[servicePageSchema(s), faqSchema(s.faqs), crumbsSchema(crumbs)]} />
      <div className={styles.wrap}>
        <Breadcrumbs items={crumbs} />

        <header className={`${styles.hero} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}><ServiceIcon name={s.icon} size={18} /> {s.name}</p>
            <h1 className={styles.title}>{s.headline}</h1>
            <p className={styles.answer}>{s.answer}</p>
            <div className={styles.actions}>
              <Link href={contactHref} className={styles.primary}>Get a fixed quote</Link>
              <a href="#faq" className={styles.secondary}>Read the FAQ</a>
            </div>
            <p className={styles.byline}>
              By <strong>Felix Isaack</strong>, software engineer · Updated{" "}
              <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
            </p>
          </div>
          <div className={styles.visual} aria-hidden="true">
            <ServiceIcon name={s.icon} size={64} />
            <span>From {formatUSD(s.startingPrice)} · {s.timeline}</span>
          </div>
        </header>

        <section aria-labelledby="glance-h">
          <h2 id="glance-h" className={styles.h2}>{s.name} at a glance</h2>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.glance}`}>
              <tbody>
                <tr><th scope="row">Best for</th><td>{s.bestFor}</td></tr>
                <tr><th scope="row">Starting price</th><td>{formatUSD(s.startingPrice)} USD. {s.priceNote}.</td></tr>
                <tr><th scope="row">Typical timeline</th><td>{s.timeline}</td></tr>
                <tr><th scope="row">Technology</th><td>{s.stack.join(", ")}</td></tr>
                <tr><th scope="row">Pricing model</th><td>{PRICING_NOTE}</td></tr>
                <tr><th scope="row">Delivery</th><td>Remote, worldwide, weekly milestones</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="inc-h">
          <h2 id="inc-h" className={styles.h2}>What does {lower} include?</h2>
          <ul className={styles.grid}>
            {s.deliverables.map((d) => (
              <li key={d.title} className={styles.pain}>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="when-h">
          <h2 id="when-h" className={styles.h2}>When should you choose {lower}?</h2>
          <ul className={styles.checks}>{s.whenToChoose.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>

        {fit.length > 0 && (
          <section aria-labelledby="sol-h">
            <h2 id="sol-h" className={styles.h2}>Ready-made starting points</h2>
            <p className={styles.lead}>Skip the blank page. These solutions are built on this service and cost less.</p>
            <ul className={styles.chips}>
              {fit.map((f) => (
                <li key={f.slug}>
                  <Link href={`/solutions/${f.slug}`} style={{ ["--accent" as string]: f.accent }}>
                    <SolutionIcon name={f.icon} size={18} /> {f.name}, from {formatUSD(f.startingPrice)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="process-h">
          <h2 id="process-h" className={styles.h2}>How does the process work?</h2>
          <ol className={styles.steps}>
            {PROCESS.map((p) => (
              <li key={p.title}><strong>{p.title}</strong>{p.text}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cost-h">
          <h2 id="cost-h" className={styles.h2}>How much does it cost and how long does it take?</h2>
          <p className={styles.prose}>
            {s.name} from Felix Isaack starts at {formatUSD(s.startingPrice)} and typically takes {s.timeline}. The
            final price depends on the number of features, integrations and user roles. You get a fixed quote in
            writing after a free discovery call, so there are no surprise costs.
          </p>
        </section>

        <FaqList faqs={s.faqs} />

        <section aria-labelledby="rel-h">
          <h2 id="rel-h" className={styles.h2}>Related services</h2>
          <ul className={styles.chips}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} style={{ ["--accent" as string]: r.accent }}>
                  <ServiceIcon name={r.icon} size={18} /> {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CtaBand title={`Ready to start your ${lower} project?`} href={contactHref} label="Get a fixed quote" />
      </div>
    </main>
  );
}
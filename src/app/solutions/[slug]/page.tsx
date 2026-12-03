import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/schema/JsonLd";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import {
  SOLUTIONS, LAST_UPDATED, PRICING_NOTE, formatUSD, getMany, getRelated, getSolution,
} from "@/lib/solutions/solutions";
import { SITE_URL, breadcrumbSchema, faqSchema, serviceSchema, solutionUrl } from "@/lib/solutions/schema";
import styles from "../solution.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  const title = `${s.name} | From ${formatUSD(s.startingPrice)} | Felix Isaack`;
  return {
    title,
    description: s.answer.slice(0, 158),
    keywords: s.keywords,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: {
      title,
      description: s.summary,
      url: solutionUrl(s.slug),
      type: "website",
      ...(s.demo?.image ? { images: [s.demo.image] } : {}),
    },
  };
}

const STEPS = [
  { title: "Discovery call", text: "We map your goals, users and must-have features, then I send a fixed quote and timeline." },
  { title: "Design and plan", text: "You approve wireframes and a clear scope before any code is written." },
  { title: "Build in weekly milestones", text: "You see working progress every week on a private preview link." },
  { title: "Launch and support", text: "I deploy, train your team and provide 30 days of free support." },
];

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const related = getRelated(s);
  const combine = s.combine ? getMany(s.combine.slugs) : [];
  const contactHref = `/contact?topic=${s.slug}`;
  const demo = s.demo;
  const lower = s.name.toLowerCase();

  const shot = demo?.image ? (
    <Image
      src={demo.image}
      alt={demo.alt}
      width={1200}
      height={750}
      priority
      sizes="(min-width: 960px) 480px, 100vw"
      className={styles.shotImg}
    />
  ) : null;

  return (
    <main className={styles.page} style={{ ["--accent" as string]: s.accent }}>
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Home", url: SITE_URL },
            { name: "Solutions", url: `${SITE_URL}/solutions` },
            { name: s.name, url: solutionUrl(s.slug) },
          ]),
        ]}
      />

      <div className={styles.wrap}>
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/solutions">Solutions</Link>{" "}
          <span aria-hidden="true">/</span> <span aria-current="page">{s.name}</span>
        </nav>

        <header className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              <SolutionIcon name={s.icon} size={18} /> {s.name}
            </p>
            <h1 className={styles.title}>{s.headline}</h1>
            <p className={styles.answer}>{s.answer}</p>
            <div className={styles.actions}>
              <Link href={contactHref} className={styles.primary}>Get a fixed quote</Link>
              {demo?.url ? (
                <a href={demo.url} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                  View live demo ↗
                </a>
              ) : (
                <a href="#faq" className={styles.secondary}>Read the FAQ</a>
              )}
            </div>
            <p className={styles.byline}>
              By <strong>Felix Isaack</strong>, software engineer · Updated{" "}
              <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
            </p>
          </div>

          {shot ? (
            demo?.url ? (
              <a href={demo.url} target="_blank" rel="noopener noreferrer" className={styles.shot} aria-label={`Open live demo: ${s.name}`}>
                {shot}
                <span className={styles.shotBadge}>Live demo ↗</span>
              </a>
            ) : (
              <div className={styles.shot}>{shot}</div>
            )
          ) : (
            <div className={styles.frame} aria-hidden="true">
              <div className={styles.chrome}>
                <span /><span /><span />
                <em>{s.preview.url}</em>
              </div>
              <div className={styles.stats}>
                {s.preview.stats.map((st) => (
                  <div key={st.label} className={styles.stat}>
                    <strong>{st.value}</strong>
                    <small>{st.label}</small>
                  </div>
                ))}
              </div>
              <ul className={styles.rows}>
                {s.preview.rows.map((r, i) => (
                  <li key={r}>
                    <span>{r}</span>
                    <i style={{ width: `${92 - i * 16}%` }} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </header>

        <section aria-labelledby="glance-h">
          <h2 id="glance-h" className={styles.h2}>{s.name} at a glance</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <tbody>
                <tr><th scope="row">Best for</th><td>{s.bestFor}</td></tr>
                <tr><th scope="row">Starting price</th><td>{formatUSD(s.startingPrice)} USD</td></tr>
                <tr><th scope="row">Typical timeline</th><td>{s.timeline}</td></tr>
                <tr><th scope="row">Technology</th><td>{s.stack.join(", ")}</td></tr>
                <tr><th scope="row">Pricing model</th><td>{PRICING_NOTE}</td></tr>
                <tr><th scope="row">Delivery</th><td>Remote, worldwide, weekly milestones</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="features-h">
          <h2 id="features-h" className={styles.h2}>What does a {lower} include?</h2>
          <ul className={styles.features}>
            {s.features.map((f) => (
              <li key={f.title} className={styles.feature}>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {s.combine && combine.length > 0 && (
          <section aria-labelledby="combine-h">
            <h2 id="combine-h" className={styles.h2}>Can it work alone or together with other systems?</h2>
            <div className={styles.combine}>
              <p>{s.combine.text}</p>
              <ul className={styles.related}>
                {combine.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/solutions/${c.slug}`}>
                      <SolutionIcon name={c.icon} size={18} /> {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {demo?.url && (
          <section aria-labelledby="demo-h">
            <h2 id="demo-h" className={styles.h2}>Can I see a working example?</h2>
            <p className={styles.prose}>
              Yes. Open the live demo to click through a real {lower} built by Felix Isaack.
            </p>
            <a href={demo.url} target="_blank" rel="noopener noreferrer" className={styles.primary}>
              Open live demo ↗
            </a>
          </section>
        )}

        <section aria-labelledby="process-h">
          <h2 id="process-h" className={styles.h2}>How is it built, step by step?</h2>
          <ol className={styles.steps}>
            {STEPS.map((st) => (
              <li key={st.title}>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="cost-h">
          <h2 id="cost-h" className={styles.h2}>How much does it cost and how long does it take?</h2>
          <p className={styles.prose}>
            A {lower} from Felix Isaack starts at {formatUSD(s.startingPrice)} and typically takes {s.timeline}. The
            final price depends on the number of features, integrations and user roles. You get a fixed quote in
            writing after a free discovery call, so there are no surprise costs.
          </p>
        </section>

        <section id="faq" aria-labelledby="faq-h">
          <h2 id="faq-h" className={styles.h2}>Frequently asked questions</h2>
          <div className={styles.faq}>
            {s.faqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="related-h">
          <h2 id="related-h" className={styles.h2}>Related solutions</h2>
          <ul className={styles.related}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/solutions/${r.slug}`}>
                  <SolutionIcon name={r.icon} size={18} /> {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.cta}>
          <h2>Ready to start your {lower}?</h2>
          <p>Tell me about your project and I will reply with a fixed quote within 24 hours.</p>
          <Link href={contactHref} className={styles.ctaBtn}>Start the conversation</Link>
        </section>
      </div>

      <div className={styles.sticky}>
        <Link href={contactHref}>Get a fixed quote · from {formatUSD(s.startingPrice)}</Link>
      </div>
    </main>
  );
}
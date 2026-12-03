import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import CtaBand from "@/components/content/CtaBand";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { CASE_STUDIES, getCaseStudy } from "@/lib/content/case-studies";
import { getIndustry } from "@/lib/content/industries";
import { caseStudySchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { getSolution, formatUSD } from "@/lib/solutions/solutions";
import { SITE_URL } from "@/lib/schema/identity";
import { formatDate } from "@/lib/content/utils";
import styles from "@/styles/content.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => CASE_STUDIES.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.title} | Felix Isaack`,
    description: c.answer.slice(0, 158),
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: {
      title: c.title,
      description: c.summary,
      url: `${SITE_URL}/case-studies/${c.slug}`,
      type: "article",
      ...(c.demo.image ? { images: [c.demo.image] } : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const s = getSolution(c.solution);
  const ind = getIndustry(c.industry);
  const path = `/case-studies/${c.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", href: "/" },
    { name: "Case studies", href: "/case-studies" },
    { name: c.title, href: path },
  ];

  const img = c.demo.image ? (
    <Image src={c.demo.image} alt={c.demo.alt} width={1200} height={750} priority sizes="(min-width: 960px) 480px, 100vw" className={styles.shotImg} />
  ) : null;

  return (
    <main className={styles.page} style={{ ["--accent" as string]: s?.accent }}>
      <JsonLd
        data={[
          caseStudySchema({
            title: c.title,
            description: c.answer,
            path,
            published: c.date,
            about: s?.name ?? c.title,
            keywords: [...c.stack, s?.name ?? "", ind?.name ?? ""].filter(Boolean),
            image: c.demo.image || undefined,
          }),
          crumbsSchema(crumbs),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={crumbs} />

        <header className={`${styles.hero} ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>
              {s && <SolutionIcon name={s.icon} size={18} />} {c.status === "demo" ? "Demo project" : "Client project"}
            </p>
            <h1 className={styles.title}>{c.title}</h1>
            <p className={styles.answer}>{c.answer}</p>
            <div className={styles.actions}>
              <Link href={`/contact?topic=${c.solution}`} className={styles.primary}>Get a similar project</Link>
              {c.demo.url && (
                <a href={c.demo.url} target="_blank" rel="noopener noreferrer" className={styles.secondary}>View live demo ↗</a>
              )}
            </div>
            <p className={styles.byline}>
              By <strong>Felix Isaack</strong> · <time dateTime={c.date}>{formatDate(c.date)}</time>
            </p>
          </div>

          {img ? (
            c.demo.url ? (
              <a href={c.demo.url} target="_blank" rel="noopener noreferrer" className={styles.shot} aria-label={`Open live demo: ${c.title}`}>
                {img}<span className={styles.shotBadge}>Live demo ↗</span>
              </a>
            ) : (
              <div className={styles.shot}>{img}</div>
            )
          ) : (
            <div className={styles.visual} aria-hidden="true">
              {s && <SolutionIcon name={s.icon} size={64} />}
              <span>{s?.name}</span>
            </div>
          )}
        </header>

        {c.status === "demo" && (
          <p className={styles.note}>
            This is a demo project built to show what a {s?.name.toLowerCase()} looks like. Names, data and content
            are sample content, not a real customer.
          </p>
        )}

        <section aria-labelledby="glance-h">
          <h2 id="glance-h" className={styles.h2}>Project at a glance</h2>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.glance}`}>
              <tbody>
                <tr><th scope="row">Project type</th><td>{c.status === "demo" ? "Demo project" : "Client project"}</td></tr>
                {ind && <tr><th scope="row">Industry</th><td><Link href={`/industries/${ind.slug}`}>{ind.name}</Link></td></tr>}
                {s && <tr><th scope="row">Solution</th><td><Link href={`/solutions/${s.slug}`}>{s.name}</Link> (from {formatUSD(s.startingPrice)})</td></tr>}
                <tr><th scope="row">Technology</th><td>{c.stack.join(", ")}</td></tr>
                {c.metrics.map((m) => (
                  <tr key={m.label}><th scope="row">{m.label}</th><td>{m.value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="challenge-h">
          <h2 id="challenge-h" className={styles.h2}>What problem did this project solve?</h2>
          <p className={styles.prose}>{c.challenge}</p>
        </section>

        <section aria-labelledby="approach-h">
          <h2 id="approach-h" className={styles.h2}>How was it built?</h2>
          <ol className={styles.steps}>{c.approach.map((a) => <li key={a}>{a}</li>)}</ol>
        </section>

        <section aria-labelledby="delivered-h">
          <h2 id="delivered-h" className={styles.h2}>What does it include?</h2>
          <ul className={styles.checks}>{c.delivered.map((d) => <li key={d}>{d}</li>)}</ul>
        </section>

        <CtaBand title="Want something similar?" href={`/contact?topic=${c.solution}`} />
      </div>
    </main>
  );
}
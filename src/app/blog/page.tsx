import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import CtaBand from "@/components/content/CtaBand";
import { POSTS, postMinutes } from "@/lib/content/posts";
import { collectionPageSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { formatDate } from "@/lib/content/utils";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

const TITLE = "Software and Website Guides | Costs, Comparisons and How-Tos";
const DESCRIPTION =
  "Plain-English guides on custom software costs, CRM and POS choices, and websites for churches and restaurants, by software engineer Felix Isaack.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/blog`, type: "website" },
};

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }];

export default function BlogPage() {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <main className={styles.page}>
      <JsonLd
        data={[
          collectionPageSchema({
            name: "Blog",
            description: DESCRIPTION,
            path: "/blog",
            items: posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
          }),
          crumbsSchema(CRUMBS),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Blog</p>
          <h1 className={styles.title}>Guides on software, websites and what they cost</h1>
          <p className={styles.answer}>
            Straight answers for business owners: what custom software costs, which tools to choose and what your
            website needs. Every guide opens with a short answer, so you can decide quickly.
          </p>
        </header>

        <ul className={styles.grid}>
          {posts.map((p) => (
            <li key={p.slug} className={styles.card}>
              <Link href={`/blog/${p.slug}`} className={styles.cardLink}>
                <span className={styles.tag}>{p.category}</span>
                <h2 className={styles.cardTitle}>{p.title}</h2>
                <p className={styles.cardText}>{p.description}</p>
                <span className={styles.meta}>
                  <time dateTime={p.published}>{formatDate(p.published)}</time> · {postMinutes(p)} min read
                </span>
                <span className={styles.more}>Read guide →</span>
              </Link>
            </li>
          ))}
        </ul>

        <CtaBand title="Need help choosing?" text="Tell me about your business and I will recommend the simplest solution that fits." />
      </div>
    </main>
  );
}
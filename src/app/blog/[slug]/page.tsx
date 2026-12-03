import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import PostBody from "@/components/blog/PostBody";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { POSTS, getPost, postMinutes, postWords } from "@/lib/content/posts";
import { articleSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { formatUSD, getSolution } from "@/lib/solutions/solutions";
import { formatDate, slugify } from "@/lib/content/utils";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: `${p.title} | Felix Isaack`,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      title: p.title,
      description: p.description,
      url: `${SITE_URL}/blog/${p.slug}`,
      type: "article",
      publishedTime: p.published,
      modifiedTime: p.modified,
      authors: ["Felix Isaack"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const path = `/blog/${p.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: p.title, href: path },
  ];
  const toc = p.blocks.filter((b) => b.type === "h2").map((b) => b.text);
  const s = getSolution(p.solution);
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <main className={styles.page} style={{ ["--accent" as string]: s?.accent }}>
      <JsonLd
        data={[
          articleSchema({
            title: p.title,
            description: p.description,
            path,
            published: p.published,
            modified: p.modified,
            words: postWords(p),
          }),
          faqSchema(p.faqs),
          crumbsSchema(crumbs),
        ]}
      />
      <div className={styles.wrap}>
        <Breadcrumbs items={crumbs} />

        <header className={styles.hero}>
          <p className={styles.eyebrow}>{p.category}</p>
          <h1 className={styles.title}>{p.title}</h1>
          <p className={styles.byline}>
            By <strong>Felix Isaack</strong>, software engineer · Updated{" "}
            <time dateTime={p.modified}>{formatDate(p.modified)}</time> · {postMinutes(p)} min read
          </p>
        </header>

        <div className={styles.article}>
          <nav aria-label="On this page" className={styles.toc}>
            <strong>On this page</strong>
            <ol>
              {toc.map((t) => <li key={t}><a href={`#${slugify(t)}`}>{t}</a></li>)}
              <li><a href="#faq">FAQ</a></li>
            </ol>
          </nav>

          <article>
            <div className={styles.quick}>
              <strong>Quick answer</strong>
              <p>{p.quickAnswer}</p>
            </div>
            <PostBody blocks={p.blocks} />
            <FaqList faqs={p.faqs} />

            {s && (
              <section aria-labelledby="next-h">
                <h2 id="next-h" className={styles.h2}>Related solution</h2>
                <ul className={styles.chips}>
                  <li>
                    <Link href={`/solutions/${s.slug}`}>
                      <SolutionIcon name={s.icon} size={18} /> {s.name}, from {formatUSD(s.startingPrice)}
                    </Link>
                  </li>
                </ul>
              </section>
            )}

            {more.length > 0 && (
              <section aria-labelledby="more-h">
                <h2 id="more-h" className={styles.h2}>More guides</h2>
                <ul className={styles.chips}>
                  {more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`}>{m.title}</Link></li>)}
                </ul>
              </section>
            )}
          </article>
        </div>

        <CtaBand title="Want this built for your business?" href={`/contact?topic=${p.solution}`} />
      </div>
    </main>
  );
}
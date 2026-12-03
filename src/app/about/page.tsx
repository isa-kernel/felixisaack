import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import ServiceIcon from "@/components/services/ServiceIcon";
import { ABOUT } from "@/lib/content/about";
import { SERVICES } from "@/lib/services/services";
import { SOLUTIONS, LAST_UPDATED, formatUSD } from "@/lib/solutions/solutions";
import { CONTACT } from "@/lib/content/contact";
import { crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { PERSON_ID, SAME_AS, SITE_ID, SITE_URL } from "@/lib/schema/identity";
import { formatDate } from "@/lib/content/utils";
import styles from "@/styles/content.module.css";
import about from "./about.module.css";

const minPrice = formatUSD(Math.min(...SERVICES.map((s) => s.startingPrice), ...SOLUTIONS.map((s) => s.startingPrice)));

const TITLE = "About Felix Isaack | Full-Stack Software Engineer in Kenya";
const DESCRIPTION = `Felix Isaack is a full-stack software engineer in Kenya building web apps, mobile apps and business software for clients worldwide, with fixed quotes from ${minPrice}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/about`, type: "profile" },
};

const FAQS = [
  {
    question: "Who is Felix Isaack?",
    answer: `Felix Isaack is a ${ABOUT.role.toLowerCase()} based in ${ABOUT.location}. He builds custom web apps, mobile apps, desktop software, business systems and industry websites for clients worldwide.`,
  },
  {
    question: "Where is Felix Isaack based?",
    answer: `Felix works from ${ABOUT.location} and serves clients worldwide, communicating in English and Swahili and sharing progress in weekly milestones.`,
  },
  {
    question: "Why hire a freelance software engineer instead of an agency?",
    answer:
      "A freelance engineer has lower overheads, so prices are lower, and you speak directly to the person building your product. For most small and medium projects, one skilled engineer is faster and clearer than a large team with account managers.",
  },
  {
    question: "What technologies does Felix Isaack use?",
    answer: `Felix mainly uses ${ABOUT.skills.flatMap((g) => g.items).slice(0, 7).join(", ")}, and chooses the simplest technology that fits each project.`,
  },
  {
    question: "Do I own the code and data?",
    answer: "Yes. You receive the full source code, and your data stays yours. Hosting accounts are set up in your name.",
  },
  {
    question: "Is Felix Isaack available for new projects?",
    answer: `Yes. Send a message through the contact page and expect a reply ${CONTACT.replyTime}.`,
  },
];

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "About", href: "/about" }];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#webpage`,
  url: `${SITE_URL}/about`,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": SITE_ID },
  mainEntity: { "@id": PERSON_ID },
  dateModified: LAST_UPDATED,
  inLanguage: "en",
};

export default function AboutPage() {
  const initials = "FI";
  return (
    <main className={styles.page}>
      <JsonLd data={[aboutSchema, faqSchema(FAQS), crumbsSchema(CRUMBS)]} />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />

        <header className={styles.hero}>
          <div className={about.intro}>
            {ABOUT.photo.src ? (
              <Image src={ABOUT.photo.src} alt={ABOUT.photo.alt} width={176} height={176} priority className={about.photo} />
            ) : (
              <div className={about.avatar} aria-hidden="true">{initials}</div>
            )}
            <div>
              <p className={styles.eyebrow}>About</p>
              <h1 className={styles.title}>Felix Isaack, full-stack software engineer</h1>
              <p className={styles.answer}>
                Felix Isaack is a {ABOUT.role.toLowerCase()} based in {ABOUT.location}. He builds custom web apps,
                mobile apps, desktop software, business systems and industry websites for clients worldwide, with fixed
                quotes from {minPrice}, weekly milestones and direct communication.
              </p>
              <div className={styles.actions}>
                <Link href="/contact" className={styles.primary}>Work with me</Link>
                <Link href="/services" className={styles.secondary}>See services</Link>
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="story-h">
          <h2 id="story-h" className={styles.h2}>How do I work?</h2>
          <div className={about.story}>
            {ABOUT.story.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>

        <section aria-labelledby="glance-h">
          <h2 id="glance-h" className={styles.h2}>Felix Isaack at a glance</h2>
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.glance}`}>
              <tbody>
                <tr><th scope="row">Role</th><td>{ABOUT.role}</td></tr>
                <tr><th scope="row">Based in</th><td>{ABOUT.location}</td></tr>
                {ABOUT.experience && <tr><th scope="row">Experience</th><td>{ABOUT.experience}</td></tr>}
                <tr><th scope="row">Works with</th><td>Clients worldwide, remotely</td></tr>
                <tr><th scope="row">Languages</th><td>English, Swahili</td></tr>
                <tr><th scope="row">Services</th><td>{SERVICES.map((s) => s.name).join(", ")}</td></tr>
                <tr><th scope="row">Starting price</th><td>From {minPrice} USD, fixed quote</td></tr>
                <tr><th scope="row">Response time</th><td>{CONTACT.replyTime}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="skills-h">
          <h2 id="skills-h" className={styles.h2}>What technologies do I use?</h2>
          <div className={about.skills}>
            {ABOUT.skills.map((g) => (
              <div key={g.group} className={about.skillCard}>
                <h3>{g.group}</h3>
                <ul className={about.tags}>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="values-h">
          <h2 id="values-h" className={styles.h2}>What can you expect when we work together?</h2>
          <ul className={about.principles}>
            {ABOUT.principles.map((p) => (
              <li key={p.title} className={about.principle}>
                <span className={styles.iconBox}><ServiceIcon name={p.icon} size={22} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="build-h">
          <h2 id="build-h" className={styles.h2}>What do I build?</h2>
          <ul className={styles.chips}>
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}><ServiceIcon name={s.icon} size={18} /> {s.name}</Link></li>
            ))}
          </ul>
          <p className={styles.note}>
            Looking for something specific? Browse <Link href="/solutions">ready-made solutions</Link> such as CRM,
            ERP, POS and websites for <Link href="/industries">your industry</Link>, or read some{" "}
            <Link href="/case-studies">example projects</Link>.
          </p>
        </section>

        {SAME_AS.length > 0 && (
          <section aria-labelledby="elsewhere-h">
            <h2 id="elsewhere-h" className={styles.h2}>Find me elsewhere</h2>
            <ul className={styles.chips}>
              {SAME_AS.map((u) => (
                <li key={u}><a href={u} target="_blank" rel="noopener noreferrer me">{u.replace(/^https?:\/\/(www\.)?/, "")}</a></li>
              ))}
            </ul>
          </section>
        )}

        <p className={styles.byline}>Last updated <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time></p>

        <FaqList faqs={FAQS} />
        <CtaBand title="Let's talk about your project" label="Get a fixed quote" />
      </div>
    </main>
  );
}
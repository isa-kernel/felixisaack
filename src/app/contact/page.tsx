import type { Metadata } from "next";
import JsonLd from "@/components/schema/JsonLd";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import FaqList from "@/components/content/FaqList";
import ContactForm from "@/components/forms/ContactForm";
import ContactIcon from "@/components/ui/ContactIcon";
import { CONTACT, whatsappLink } from "@/lib/content/contact";
import { contactPageSchema, crumbsSchema, type Crumb } from "@/lib/content/schema";
import { faqSchema } from "@/lib/solutions/schema";
import { SOLUTIONS } from "@/lib/solutions/solutions";
import { SERVICES } from "@/lib/services/services";
import { SITE_URL } from "@/lib/schema/identity";
import styles from "@/styles/content.module.css";

const TITLE = "Contact Felix Isaack | Get a Fixed Quote for Software or a Website";
const DESCRIPTION =
  "Contact software engineer Felix Isaack to discuss a web app, mobile app, business system or website. Replies within 24 hours with an affordable fixed quote.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/contact`, type: "website" },
};

const FAQS = [
  {
    question: "How do I start a project with Felix Isaack?",
    answer:
      "Send the form on this page with a short description of what you want. I reply within 24 hours, we hold a short discovery call, and you receive a fixed quote in writing.",
  },
  {
    question: "I have a small budget. Can you still help?",
    answer:
      "Yes. Tell me your budget in the form and I will suggest the simplest version that fits it, such as a focused first release with more features added later. Starting small is often the smartest way to begin.",
  },
  {
    question: "Do you work with clients in other countries and time zones?",
    answer:
      "Yes. I work remotely with clients worldwide from East Africa Time (UTC+3), communicate in English and Swahili, and share progress in weekly milestones so time zones are not a problem.",
  },
  {
    question: "How do I pay?",
    answer:
      "Projects are quoted in USD and paid in milestones, so you pay as work is delivered. Common methods include bank transfer, card and mobile money. Ask about other options.",
  },
  {
    question: "Will you sign an NDA?",
    answer: "Yes. If your project is confidential, I can sign a mutual NDA before we discuss details.",
  },
];

const CRUMBS: Crumb[] = [{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }];

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { topic } = await searchParams;
  const topics = [
    ...SERVICES.map((s) => ({ value: s.slug, label: s.name })),
    ...SOLUTIONS.map((s) => ({ value: s.slug, label: s.name })),
    { value: "other", label: "Something else" },
  ];
  const defaultTopic = topics.some((t) => t.value === topic) ? (topic as string) : "other";
  const wa = whatsappLink();

  return (
    <main className={styles.page}>
      <JsonLd data={[contactPageSchema(), faqSchema(FAQS), crumbsSchema(CRUMBS)]} />
      <div className={styles.wrap}>
        <Breadcrumbs items={CRUMBS} />
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Contact</p>
          <h1 className={styles.title}>Tell me what you want to build</h1>
          <p className={styles.answer}>
            Contact Felix Isaack, a full-stack software engineer, to discuss a website, web app, mobile app or
            business system. Send the form, email or WhatsApp, and expect a reply {CONTACT.replyTime} with questions
            or an affordable fixed quote. I work remotely with clients worldwide from {CONTACT.timezone}.
          </p>
        </header>

        <div className={styles.contactGrid}>
          <ContactForm topics={topics} defaultTopic={defaultTopic} />

          <aside className={styles.channels} aria-label="Other ways to reach me">
            <a className={styles.channel} href={`mailto:${CONTACT.email}`}>
              <span className={styles.channelIcon}><ContactIcon name="mail" /></span>
              <span className={styles.channelText}>
                <strong>Email</strong>
                <span>{CONTACT.email}</span>
              </span>
            </a>
            {wa && (
              <a className={`${styles.channel} ${styles.channelWa}`} href={wa} target="_blank" rel="noopener noreferrer">
                <span className={styles.channelIcon}><ContactIcon name="whatsapp" /></span>
                <span className={styles.channelText}>
                  <strong>WhatsApp</strong>
                  <span>Chat directly, replies within the day</span>
                </span>
              </a>
            )}
            <div className={styles.channel}>
              <span className={styles.channelIcon}><ContactIcon name="clock" /></span>
              <span className={styles.channelText}>
                <strong>Response time</strong>
                <span>{CONTACT.replyTime}, Monday to Saturday</span>
              </span>
            </div>
            <div className={styles.channel}>
              <span className={styles.channelIcon}><ContactIcon name="globe" /></span>
              <span className={styles.channelText}>
                <strong>Working hours</strong>
                <span>{CONTACT.timezone}, flexible for overlap with your time zone</span>
              </span>
            </div>
          </aside>
        </div>

        <section aria-labelledby="next-h">
          <h2 id="next-h" className={styles.h2}>What happens after I contact you?</h2>
          <ol className={styles.steps}>
            <li>I read your message and reply within 24 hours with any questions.</li>
            <li>We hold a short discovery call to agree scope and priorities.</li>
            <li>You receive a fixed quote in writing, tailored to your budget.</li>
            <li>We start, and you see working progress every week.</li>
          </ol>
        </section>

        <FaqList faqs={FAQS} />
      </div>
    </main>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/schema/JsonLd";
import FaqList from "@/components/content/FaqList";
import CtaBand from "@/components/content/CtaBand";
import ServiceIcon from "@/components/services/ServiceIcon";
import SolutionIcon from "@/components/solutions/SolutionIcon";
import { homepageSchema } from "@/lib/schema/homepage";
import { SERVICES, PROCESS } from "@/lib/services/services";
import { SOLUTIONS, getSolution } from "@/lib/solutions/solutions";
import { INDUSTRIES } from "@/lib/content/industries";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { POSTS, postMinutes } from "@/lib/content/posts";
import { faqSchema } from "@/lib/solutions/schema";
import { SITE_URL } from "@/lib/schema/identity";
import c from "@/styles/content.module.css";
import h from "./page.module.css";

const TITLE = "Felix Isaack | Affordable Full-Stack Software Engineer for Hire";
const DESCRIPTION =
  "Hire an affordable full-stack software engineer for web apps, mobile apps, ERP, CRM and business websites. Fixed quotes tailored to your budget, remote delivery worldwide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, type: "website" },
};

const INCLUDED = [
  "Free discovery call and written quote",
  "Fixed price, paid in milestones",
  "Weekly progress on a private preview link",
  "Full source code and data are yours",
  "30 days of free support after launch",
];

const PRICE_FACTORS = [
  { icon: "code", title: "Number of features", text: "A focused first version costs far less than a full platform. Start small and add more later." },
  { icon: "web", title: "Integrations and payments", text: "Connecting M-Pesa, Stripe, WhatsApp, email or other tools adds some work." },
  { icon: "users", title: "Users, roles and locations", text: "More user types, branches or outlets mean more to build and test." },
  { icon: "mvp", title: "Design and content", text: "Using your existing branding and content keeps the cost down." },
] as const;

const KEEP_AFFORDABLE = [
  "Start with the smallest version that solves your main problem.",
  "Build in phases, so you pay as each part goes live.",
  "Reuse proven foundations instead of reinventing them.",
  "Work directly with me, with no agency overhead or account managers.",
];

const WHY = [
  { icon: "price", title: "Affordable, honest pricing", text: "Quotes are tailored to your budget, in USD, agreed up front and paid in milestones." },
  { icon: "quote", title: "Fixed quote, no surprises", text: "You approve the scope and price in writing before any work starts." },
  { icon: "speed", title: "Fast and mobile-first", text: "Every site and app is built for phones first, with strong Core Web Vitals." },
  { icon: "search", title: "Built to be found", text: "Clean structure, structured data and answer-first content help Google and AI assistants understand and cite your business." },
  { icon: "users", title: "One engineer, direct line", text: "You talk to the person writing the code. No account managers, no hand-offs." },
  { icon: "support", title: "Support after launch", text: "Every project includes 30 days of free support, and ongoing help is available." },
] as const;

const FAQS = [
  {
    question: "Who is Felix Isaack?",
    answer:
      "Felix Isaack is a full-stack software engineer based in Kenya who builds custom web apps, mobile apps, desktop software, business systems and websites for clients worldwide. He works directly with each client and gives affordable fixed quotes in USD.",
  },
  {
    question: "How much does custom software cost?",
    answer:
      "Every project gets an affordable fixed quote tailored to your scope and budget. Websites and small business systems cost much less than large platforms like an ERP. Share your budget on the contact page and I will tell you what is possible within it, in writing, before you commit.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on the scope. Smaller websites can go live quickly, and larger systems are built in phases so the most important parts launch first. Your fixed quote includes a schedule, and I share progress every week.",
  },
  {
    question: "Can you work with clients outside Kenya?",
    answer:
      "Yes. Felix works remotely with clients worldwide, communicates in English and Swahili, invoices in USD and shares progress in weekly milestones.",
  },
  {
    question: "Why hire a freelance engineer instead of an agency?",
    answer:
      "A freelance engineer has lower overheads, so prices are lower, and you speak directly to the person building your product. For most small and medium projects, one skilled engineer is faster and clearer than a large team.",
  },
];

export default function HomePage() {
  const guides = [...POSTS].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);

  return (
    <main className={c.page}>
      <JsonLd data={[homepageSchema, faqSchema(FAQS)]} />
      <div className={c.wrap}>
        <header className={h.hero}>
          <span className={h.glow} aria-hidden="true" />
          <div>
            <p className={c.eyebrow}>Full-stack software engineer · Kenya · Working worldwide</p>
            <h1 className={c.title}>Affordable custom software and websites, built by an engineer you can talk to</h1>
            <p className={c.answer}>
              Felix Isaack is a full-stack software engineer who builds custom web apps, mobile apps, desktop
              software, business systems and industry websites for clients worldwide. Every project has an affordable
              fixed quote tailored to your budget, with weekly progress updates.
            </p>
            <div className={c.actions}>
              <Link href="/contact" className={c.primary}>Get a free quote</Link>
              <a href="#pricing" className={c.secondary}>How pricing works</a>
            </div>
            <ul className={h.trust}>
              {["Fixed quotes", "Budget-friendly", "Reply within 24 hours", "Remote, worldwide"].map((t) => (
                <li key={t}><ServiceIcon name="check" size={16} /> {t}</li>
              ))}
            </ul>
          </div>

          <aside className={h.panel} aria-labelledby="panel-h">
            <h2 id="panel-h">Every project includes</h2>
            <ul className={h.included}>
              {INCLUDED.map((i) => (
                <li key={i}><ServiceIcon name="check" size={18} /> {i}</li>
              ))}
            </ul>
            <Link href="/contact" className={`${c.primary} ${h.panelBtn}`}>Tell me your budget</Link>
          </aside>
        </header>

        <section id="services" aria-labelledby="services-h">
          <h2 id="services-h" className={c.h2}>What can I build for you?</h2>
          <p className={c.lead}>Five services, from a first idea to a launched product.</p>
          <ul className={`${c.grid} ${c.grid3}`}>
            {SERVICES.map((s) => (
              <li key={s.slug} className={c.card} style={{ ["--accent" as string]: s.accent }}>
                <Link href={`/services/${s.slug}`} className={c.cardLink}>
                  <span className={c.iconBox}><ServiceIcon name={s.icon} size={26} /></span>
                  <h3 className={c.cardTitle}>{s.name}</h3>
                  <p className={c.cardText}>{s.summary}</p>
                  <span className={c.meta}>Free custom quote</span>
                  <span className={c.more}>View service →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solutions-h">
          <h2 id="solutions-h" className={c.h2}>Which ready-made solutions do you offer?</h2>
          <p className={c.lead}>Business systems and industry websites that start faster and cost less.</p>
          <ul className={`${c.grid} ${c.grid3}`}>
            {SOLUTIONS.map((s) => (
              <li key={s.slug} className={c.card} style={{ ["--accent" as string]: s.accent }}>
                <Link href={`/solutions/${s.slug}`} className={c.cardLink}>
                  <span className={c.iconBox}><SolutionIcon name={s.icon} size={24} /></span>
                  <h3 className={c.cardTitle}>{s.name}</h3>
                  <p className={c.cardText}>{s.summary}</p>
                  <span className={c.meta}>Free custom quote</span>
                  <span className={c.more}>View solution →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="pricing" aria-labelledby="pricing-h">
          <h2 id="pricing-h" className={c.h2}>How much does custom software cost?</h2>
          <p className={c.prose}>
            Felix Isaack quotes every project individually, with an affordable fixed price that fits your scope and
            budget. A simple business website costs far less than a multi-branch ERP, so the right price depends on
            what you need. Tell me your budget and I will scope the project to fit it, with the price agreed in
            writing before any work starts.
          </p>

          <h3 className={h.sub}>What affects the price?</h3>
          <ul className={h.why}>
            {PRICE_FACTORS.map((f) => (
              <li key={f.title} className={h.whyItem}>
                <span className={c.iconBox}><ServiceIcon name={f.icon} size={22} /></span>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>

          <h3 className={h.sub}>How do I keep it affordable?</h3>
          <ul className={c.checks}>
            {KEEP_AFFORDABLE.map((k) => <li key={k}>{k}</li>)}
          </ul>
          <div className={`${c.actions} ${h.priceCta}`}>
            <Link href="/contact" className={c.primary}>Share your budget</Link>
          </div>
        </section>

        <section aria-labelledby="why-h">
          <h2 id="why-h" className={c.h2}>Why hire Felix Isaack?</h2>
          <ul className={h.why}>
            {WHY.map((w) => (
              <li key={w.title} className={h.whyItem}>
                <span className={c.iconBox}><ServiceIcon name={w.icon} size={22} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ind-h">
          <h2 id="ind-h" className={c.h2}>Which industries do I work with?</h2>
          <ul className={c.chips}>
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}`} style={{ ["--accent" as string]: i.accent }}>
                  <SolutionIcon name={i.icon} size={18} /> {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="process-h">
          <h2 id="process-h" className={c.h2}>How does a project work?</h2>
          <ol className={c.steps}>
            {PROCESS.map((p) => <li key={p.title}><strong>{p.title}</strong>{p.text}</li>)}
          </ol>
        </section>

        <section aria-labelledby="work-h">
          <h2 id="work-h" className={c.h2}>Can I see examples of your work?</h2>
          <ul className={`${c.grid} ${c.grid3}`}>
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <li key={cs.slug} className={c.card} style={{ ["--accent" as string]: getSolution(cs.solution)?.accent }}>
                <Link href={`/case-studies/${cs.slug}`} className={c.cardLink}>
                  <span className={c.badge}>{cs.status === "demo" ? "Demo project" : "Client project"}</span>
                  <h3 className={c.cardTitle}>{cs.title}</h3>
                  <p className={c.cardText}>{cs.summary}</p>
                  <span className={c.more}>Read case study →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="guides-h">
          <h2 id="guides-h" className={c.h2}>Latest guides</h2>
          <ul className={`${c.grid} ${c.grid3}`}>
            {guides.map((p) => (
              <li key={p.slug} className={c.card}>
                <Link href={`/blog/${p.slug}`} className={c.cardLink}>
                  <span className={c.tag}>{p.category}</span>
                  <h3 className={c.cardTitle}>{p.title}</h3>
                  <span className={c.meta}>{postMinutes(p)} min read</span>
                  <span className={c.more}>Read guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FaqList faqs={FAQS} />
        <CtaBand title="Ready to build something great?" label="Get a free quote" />
      </div>
    </main>
  );
}
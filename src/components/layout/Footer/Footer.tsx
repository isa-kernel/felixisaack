import Link from "next/link";
import { SERVICES } from "@/lib/services/services";
import { SOLUTIONS } from "@/lib/solutions/solutions";
import { CONTACT, whatsappLink } from "@/lib/content/contact";
import ContactIcon from "@/components/ui/ContactIcon";
import styles from "./Footer.module.css";

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const wa = whatsappLink();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <strong>Felix Isaack</strong>
          <p>Affordable full-stack software engineer building web apps, mobile apps, business systems and websites for clients worldwide.</p>
          <ul className={styles.contact}>
            <li>
              <a href={`mailto:${CONTACT.email}`}>
                <ContactIcon name="mail" size={18} /> {CONTACT.email}
              </a>
            </li>
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  <ContactIcon name="whatsapp" size={18} /> Chat on WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>

        <nav aria-label="Services" className={styles.col}>
          <h2>Services</h2>
          <ul>{SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Solutions" className={styles.col}>
          <h2>Solutions</h2>
          <ul>{SOLUTIONS.map((s) => <li key={s.slug}><Link href={`/solutions/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Company" className={styles.col}>
          <h2>Company</h2>
          <ul>{COMPANY.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className={styles.legal}>
        © {new Date().getFullYear()} Felix Isaack. Quotes in USD. Based in Kenya, working worldwide.
      </div>
    </footer>
  );
}
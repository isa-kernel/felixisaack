import Link from "next/link";
import styles from "@/styles/content.module.css";

export default function CtaBand({
  title,
  text = "Tell me about your project and I will reply with a fixed quote within 24 hours.",
  href = "/contact",
  label = "Start the conversation",
}: {
  title: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <>
      <section className={styles.cta}>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link href={href} className={styles.ctaBtn}>{label}</Link>
      </section>
      <div className={styles.sticky}>
        <Link href={href}>{label}</Link>
      </div>
    </>
  );
}
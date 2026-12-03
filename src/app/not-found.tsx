import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/styles/content.module.css";

export const metadata: Metadata = { title: "Page not found | Felix Isaack", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Error 404</p>
          <h1 className={styles.title}>This page does not exist</h1>
          <p className={styles.answer}>The link may be old or mistyped. Try one of these instead.</p>
          <div className={styles.actions}>
            <Link href="/" className={styles.primary}>Go home</Link>
            <Link href="/services" className={styles.secondary}>See services</Link>
            <Link href="/contact" className={styles.secondary}>Contact me</Link>
          </div>
        </header>
      </div>
    </main>
  );
}
import type { Faq } from "@/lib/solutions/solutions";
import styles from "@/styles/content.module.css";

export default function FaqList({ faqs, id = "faq" }: { faqs: Faq[]; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className={styles.h2}>Frequently asked questions</h2>
      <div className={styles.faq}>
        {faqs.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
import type { Block } from "@/lib/content/posts";
import { slugify } from "@/lib/content/utils";
import styles from "@/styles/content.module.css";

export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className={styles.body}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={slugify(b.text)}>{b.text}</h2>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "ul":
            return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ol>;
          case "callout":
            return <p key={i} className={styles.callout}>{b.text}</p>;
          case "table":
            return (
              <div key={i} className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr>{b.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr></thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/database/prisma";
import { isAdmin } from "@/lib/admin/auth";
import AdminNav from "@/components/admin/AdminNav";
import MediaUploader from "@/components/admin/MediaUploader";
import CopyButton from "@/components/admin/CopyButton";
import { optimizedUrl } from "@/lib/media";
import { deleteMedia } from "./actions";
import base from "../leads/leads.module.css";
import styles from "./media.module.css";

export const metadata: Metadata = { title: "Images", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function MediaPage() {
  if (!(await isAdmin())) redirect("/admin/leads");

  const items = await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <main className={base.page}>
      <AdminNav current="media" />
      <div className={base.wrap}>
        <header className={base.head}>
          <h1>Images ({items.length})</h1>
        </header>

        <MediaUploader />

        <p className={styles.help}>
          Paste a copied link into <code>demo.image</code> in <code>solutions.ts</code> or <code>case-studies.ts</code>,
          or into <code>photo.src</code> in <code>about.ts</code>.
        </p>

        {items.length === 0 && <p className={base.empty}>No images yet. Upload your first one above.</p>}

        <ul className={styles.grid}>
          {items.map((m) => {
            const link = optimizedUrl(m.url);
            return (
              <li key={m.id} className={styles.item}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={optimizedUrl(m.url, 300)} alt={m.name} width={96} height={96} loading="lazy" className={styles.thumb} />
                <div className={styles.info}>
                  <div className={styles.name}>{m.name}</div>
                  <div className={styles.meta}>
                    {m.width}×{m.height} ·{" "}
                    {m.createdAt.toLocaleDateString("en-GB", { timeZone: "Africa/Nairobi", dateStyle: "medium" })}
                  </div>
                  <code className={styles.url}>{link}</code>
                  <div className={styles.row}>
                    <CopyButton value={link} />
                    <form action={deleteMedia}>
                      <input type="hidden" name="id" value={m.id} />
                      <button type="submit" className={styles.small}>Remove</button>
                    </form>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
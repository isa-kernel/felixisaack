import type { Metadata } from "next";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";
import { isAdmin } from "@/lib/admin/auth";
import AdminNav from "@/components/admin/AdminNav";
import { loginAction } from "../actions";
import styles from "./leads.module.css";

export const metadata: Metadata = { title: "Leads", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const STATUSES = ["NEW", "CONTACTED", "WON", "LOST"] as const;

async function statusAction(fd: FormData) {
  "use server";
  if (!(await isAdmin())) return;
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!id || !STATUSES.includes(status as (typeof STATUSES)[number])) return;
  await prisma.lead.update({ where: { id }, data: { status } });
  revalidatePath("/admin/leads");
}

type Props = { searchParams: Promise<{ error?: string; status?: string }> };

export default async function LeadsPage({ searchParams }: Props) {
  const { error, status } = await searchParams;

  if (!(await isAdmin())) {
    return (
      <main className={styles.page}>
        <form action={loginAction} className={styles.login}>
          <h1>Admin</h1>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" />
          {error && <p className={styles.err} role="alert">Wrong password.</p>}
          <button type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  const filter = STATUSES.find((s) => s === status);
  const [leads, counts] = await Promise.all([
    prisma.lead.findMany({
      where: filter ? { status: filter } : undefined,
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.lead.groupBy({ by: ["status"], _count: true }),
  ]);
  const count = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const total = counts.reduce((n, c) => n + c._count, 0);

  return (
    <main className={styles.page}>
      <AdminNav current="leads" />
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h1>Leads ({total})</h1>
        </header>

        <nav className={styles.tabs} aria-label="Filter leads">
          <a href="/admin/leads" aria-current={!filter ? "page" : undefined}>All {total}</a>
          {STATUSES.map((s) => (
            <a key={s} href={`/admin/leads?status=${s}`} aria-current={filter === s ? "page" : undefined}>
              {s[0] + s.slice(1).toLowerCase()} {count(s)}
            </a>
          ))}
        </nav>

        {leads.length === 0 && <p className={styles.empty}>No leads here yet.</p>}

        <ul className={styles.list}>
          {leads.map((l) => {
            const digits = l.phone.replace(/\D/g, "").replace(/^00/, "");
            return (
              <li key={l.id} className={styles.card}>
                <div className={styles.top}>
                  <strong>{l.name}</strong>
                  <span className={`${styles.pill} ${styles[l.status] ?? ""}`}>{l.status}</span>
                </div>
                <p className={styles.meta}>
                  <time dateTime={l.createdAt.toISOString()}>
                    {l.createdAt.toLocaleString("en-GB", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" })}
                  </time>{" "}
                  · {l.topic} · {l.budget}
                </p>
                {digits && (
                  <p className={styles.phone}>
                    <a href={`tel:+${digits}`}>{l.phone}</a> ·{" "}
                    <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  </p>
                )}
                <p className={styles.msg}>{l.message}</p>
                <div className={styles.actions}>
                  <a href={`mailto:${l.email}?subject=${encodeURIComponent("Re: your project enquiry")}`}>{l.email}</a>
                  <form action={statusAction}>
                    <input type="hidden" name="id" value={l.id} />
                    <select name="status" defaultValue={l.status} aria-label={`Status for ${l.name}`}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <button type="submit">Save</button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
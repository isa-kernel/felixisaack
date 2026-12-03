import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import styles from "./AdminNav.module.css";

export default function AdminNav({ current }: { current: "leads" | "media" }) {
  return (
    <nav className={styles.nav} aria-label="Admin">
      <Link href="/admin/leads" aria-current={current === "leads" ? "page" : undefined}>Leads</Link>
      <Link href="/admin/media" aria-current={current === "media" ? "page" : undefined}>Images</Link>
      <form action={logoutAction}><button type="submit">Sign out</button></form>
    </nav>
  );
}
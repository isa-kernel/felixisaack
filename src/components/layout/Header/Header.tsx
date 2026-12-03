"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  // Menu is "open for a path", so it closes itself whenever the route changes.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={styles.header}>
      <a href="#content" className={styles.skip}>Skip to content</a>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} onClick={() => setOpenFor(null)}>
          <span className={styles.logo} aria-hidden="true">FI</span>
          Felix Isaack
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={styles.link} aria-current={active(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className={styles.cta}>Contact</Link>
        </nav>

        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenFor(open ? null : pathname)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className={styles.mobilePanel}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={styles.link} aria-current={active(n.href) ? "page" : undefined} onClick={() => setOpenFor(null)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className={`${styles.cta} ${styles.mobileCta}`} onClick={() => setOpenFor(null)}>
            Get a fixed quote
          </Link>
        </nav>
      )}
    </header>
  );
}
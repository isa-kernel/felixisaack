"use client";

import { useState } from "react";
import styles from "@/app/admin/media/media.module.css";

export default function CopyButton({ value, label = "Copy link" }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      window.prompt("Copy this link:", value);
    }
  }

  return (
    <button type="button" onClick={copy} className={`${styles.small} ${styles.copy}`} aria-live="polite">
      {done ? "Copied" : label}
    </button>
  );
}
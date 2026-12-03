"use client";

import { useState, type FormEvent } from "react";
import styles from "@/styles/content.module.css";

type Topic = { value: string; label: string };

const BUDGETS = ["Under $500", "$500 to $1,000", "$1,000 to $2,500", "$2,500 or more", "Not sure yet"];

export default function ContactForm({ topics, defaultTopic }: { topics: Topic[]; defaultTopic: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status">
        <h3>Message sent</h3>
        <p>Thank you. I will reply within 24 hours with questions or a fixed quote.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} aria-describedby="form-status">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" className={styles.input} required minLength={2} maxLength={100} autoComplete="name" />
        </div>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className={styles.input} required maxLength={200} autoComplete="email" inputMode="email" />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="phone">Phone or WhatsApp (optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={styles.input}
            maxLength={30}
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 555 123 4567"
            pattern="^\+?[0-9\s().\-]{7,24}$"
            title="Include your country code, for example +254 712 345 678"
            aria-describedby="phone-hint"
          />
          <small id="phone-hint" className={styles.hint}>Include your country code, e.g. +254 or +1.</small>
        </div>
        <div className={styles.field}>
          <label htmlFor="budget">Your budget (USD)</label>
          <select id="budget" name="budget" className={styles.input} defaultValue="Not sure yet" aria-describedby="budget-hint">
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
          <small id="budget-hint" className={styles.hint}>Tell me your budget and I will scope the project to fit it.</small>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="topic">What do you need?</label>
        <select id="topic" name="topic" className={styles.input} defaultValue={defaultTopic}>
          {topics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Tell me about your project</label>
        <textarea id="message" name="message" className={styles.input} required minLength={10} maxLength={4000} placeholder="What do you want to build, who will use it and when do you need it?" />
      </div>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="form-status" aria-live="polite">
        {status === "error" && <p className={styles.error} role="alert">{error}</p>}
      </div>

      <button type="submit" className={styles.primary} disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
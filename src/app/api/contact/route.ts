import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: bots fill this hidden field. Pretend success.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 30);
  const topic = clean(body.topic, 100) || "other";
  const budget = clean(body.budget, 60) || "Not sure yet";
  const message = clean(body.message, 4000);

  if (name.length < 2) return fail("Please enter your name.", 422);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.", 422);
  const digits = phone.replace(/\D/g, "");
  if (phone && (digits.length < 7 || digits.length > 15)) {
    return fail("Please enter a valid phone number with your country code, e.g. +254 712 345 678.", 422);
  }
  if (message.length < 10) return fail("Please tell me a little more about your project.", 422);

  // 1. Save first. The database is the source of truth.
  let saved = false;
  try {
    await prisma.lead.create({ data: { name, email, phone, topic, budget, message } });
    saved = true;
  } catch (err) {
    console.error("[contact] save failed", err);
  }

  // 2. Notify by email. Best effort, never blocks a saved lead.
  let emailed = false;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (key && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject: `New lead: ${topic} from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "not given"}\nTopic: ${topic}\nBudget: ${budget}\n\n${message}`,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      emailed = true;
    } catch (err) {
      console.error("[contact] email failed", err);
    }
  }

  if (!saved && !emailed) {
    return fail("The form is not available right now. Please email me directly.", 503);
  }
  return NextResponse.json({ ok: true });
}
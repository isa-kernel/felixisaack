import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

const COOKIE = "admin_session";

const digest = (value: string) => createHash("sha256").update(`leads:${value}`).digest();

const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export async function isAdmin() {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  return same(Buffer.from(value, "hex"), digest(secret));
}

export async function login(password: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || !same(digest(password), digest(secret))) return false;
  (await cookies()).set(COOKIE, digest(secret).toString("hex"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
  return true;
}

export async function logout() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
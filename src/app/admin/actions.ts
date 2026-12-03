"use server";

import { redirect } from "next/navigation";
import { login, logout } from "@/lib/admin/auth";

export async function loginAction(fd: FormData) {
  const ok = await login(String(fd.get("password") ?? ""));
  redirect(ok ? "/admin/leads" : "/admin/leads?error=1");
}

export async function logoutAction() {
  await logout();
  redirect("/admin/leads");
}
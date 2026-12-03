"use server";

import { createHash } from "crypto";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/database/prisma";
import { isAdmin } from "@/lib/admin/auth";

const FOLDER = "felixisaack";

type SignResult =
  | { ok: true; cloudName: string; apiKey: string; timestamp: number; folder: string; signature: string }
  | { ok: false; error: string };

type SaveResult = { ok: true } | { ok: false; error: string };

export async function signUpload(): Promise<SignResult> {
  if (!(await isAdmin())) return { ok: false, error: "Not signed in." };

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return { ok: false, error: "Cloudinary keys are missing in .env." };

  const timestamp = Math.floor(Date.now() / 1000);
  // Params are signed alphabetically, then the secret is appended.
  const signature = createHash("sha1")
    .update(`folder=${FOLDER}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");

  return { ok: true, cloudName, apiKey, timestamp, folder: FOLDER, signature };
}

export async function saveMedia(input: {
  name: string;
  url: string;
  publicId: string;
  width: number;
  height: number;
}): Promise<SaveResult> {
  if (!(await isAdmin())) return { ok: false, error: "Not signed in." };

  const name = String(input.name ?? "").trim().slice(0, 80);
  if (!name) return { ok: false, error: "Give the image a name." };
  if (!/^https:\/\/res\.cloudinary\.com\//.test(String(input.url))) return { ok: false, error: "Invalid image link." };

  await prisma.media.create({
    data: {
      name,
      url: input.url,
      publicId: String(input.publicId).slice(0, 200),
      width: Math.max(0, Math.round(Number(input.width) || 0)),
      height: Math.max(0, Math.round(Number(input.height) || 0)),
    },
  });
  revalidatePath("/admin/media");
  return { ok: true };
}

export async function deleteMedia(fd: FormData) {
  if (!(await isAdmin())) return;
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  await prisma.media.delete({ where: { id } }).catch(() => undefined);
  revalidatePath("/admin/media");
}
"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { saveMedia, signUpload } from "@/app/admin/media/actions";
import styles from "@/app/admin/media/media.module.css";

const MAX_BYTES = 10 * 1024 * 1024;

export default function MediaUploader() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f && !name) setName(f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setDone("");

    const file = fileRef.current?.files?.[0];
    if (!file) return setError("Choose an image first.");
    if (!file.type.startsWith("image/")) return setError("That file is not an image.");
    if (file.size > MAX_BYTES) return setError("The image is over 10 MB. Compress it first.");
    if (!name.trim()) return setError("Give the image a name.");

    setBusy(true);
    try {
      const sig = await signUpload();
      if (!sig.ok) throw new Error(sig.error);

      const body = new FormData();
      body.append("file", file);
      body.append("api_key", sig.apiKey);
      body.append("timestamp", String(sig.timestamp));
      body.append("folder", sig.folder);
      body.append("signature", sig.signature);

      const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? "Upload failed.");

      const saved = await saveMedia({
        name,
        url: json.secure_url,
        publicId: json.public_id,
        width: json.width,
        height: json.height,
      });
      if (!saved.ok) throw new Error(saved.error);

      if (fileRef.current) fileRef.current.value = "";
      setDone(`Saved "${name.trim()}". Copy its link below.`);
      setName("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.uploader} onSubmit={onSubmit}>
      <div className={styles.field}>
        <label htmlFor="file">Image (max 10 MB)</label>
        <input id="file" ref={fileRef} type="file" accept="image/*" onChange={onFile} className={styles.file} />
      </div>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="e.g. My portrait, Car dealer demo" className={styles.text} />
      </div>
      {error && <p className={styles.err} role="alert">{error}</p>}
      {done && <p className={styles.ok} role="status">{done}</p>}
      <button type="submit" className={styles.btn} disabled={busy}>{busy ? "Uploading..." : "Upload and get link"}</button>
    </form>
  );
}
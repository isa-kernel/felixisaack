"use client";

import { usePathname } from "next/navigation";
import ContactIcon from "@/components/ui/ContactIcon";
import { whatsappLink } from "@/lib/content/contact";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const where = pathname === "/" ? "home page" : pathname;
  const href = whatsappLink(`Hi Felix, I'm on your website (${where}) and I'd like to discuss a project.`);
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.fab} aria-label="Chat with Felix on WhatsApp">
      <ContactIcon name="whatsapp" size={28} />
      <span className={styles.label}>Chat on WhatsApp</span>
    </a>
  );
}
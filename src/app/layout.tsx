import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/schema/JsonLd";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { organizationSchema } from "@/lib/schema/organization";
import { SITE_URL } from "@/lib/schema/identity";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Felix Isaack | Affordable Full-Stack Software Engineer for Hire",
  description:
    "Affordable full-stack software engineer building web apps, mobile apps, business systems and websites for clients worldwide. Fixed quotes, remote delivery.",
  applicationName: "Felix Isaack",
  authors: [{ name: "Felix Isaack", url: SITE_URL }],
  creator: "Felix Isaack",
  openGraph: { type: "website", siteName: "Felix Isaack", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#4f46e5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <JsonLd data={organizationSchema} />
        <Header />
        <div id="content" tabIndex={-1} style={{ outline: "none" }}>{children}</div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
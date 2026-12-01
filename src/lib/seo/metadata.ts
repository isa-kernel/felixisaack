import { Metadata } from "next";
import { siteConfig } from "./site-config";

export function createMetadata(
  title?: string,
  description?: string
): Metadata {
  return {
    title: title ?? siteConfig.title,

    description:
      description ?? siteConfig.description,

    metadataBase: new URL(siteConfig.url),

    alternates: {
      canonical: "/",
    },

    openGraph: {
      title: title ?? siteConfig.title,
      description:
        description ??
        siteConfig.description,

      url: siteConfig.url,

      siteName: siteConfig.name,

      locale: "en_US",

      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: title ?? siteConfig.title,
      description:
        description ??
        siteConfig.description,
    },
  };
}
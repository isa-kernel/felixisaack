import { MetadataRoute } from "next";

export default function sitemap():
  MetadataRoute.Sitemap {

  return [
    {
      url:
        "https://felixisaack.com",
      priority: 1,
    },
  ];
}
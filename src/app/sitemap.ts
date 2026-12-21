import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/business";

// Add each page here as Phase 3.2 builds it. Blog posts join in Phase 5.
const pages = [""];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: {
        languages: {
          "en-PK": `${SITE_URL}/en${path}`,
          "ur-PK": `${SITE_URL}/ur${path}`,
          "x-default": `${SITE_URL}/en${path}`,
        },
      },
    })),
  );
}

import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/business";

import { servicePageSlugs } from "@/lib/services";

// Every page of the site. Blog posts join in Phase 5.
const pages = [
  "",
  "/services",
  ...servicePageSlugs.map((slug) => `/services/${slug}`),
  "/prices",
  "/online-apply",
  "/design",
  "/easypaisa",
  "/about",
  "/contact",
  "/reviews",
  "/credits",
];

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

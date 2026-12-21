import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

/**
 * Canonical and hreflang links for one page. Every page sets its own,
 * so a subpage never inherits the home page's canonical.
 * `path` is the locale-free path, "" for home or "/prices".
 */
export function pageAlternates(locale: Locale, path: string): Metadata {
  return {
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        "en-PK": `/en${path}`,
        "ur-PK": `/ur${path}`,
        "x-default": `/en${path}`,
      },
    },
    // No openGraph here: Next replaces nested metadata objects whole, so
    // setting openGraph.url would drop the layout's title and site name.
  };
}

import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { business } from "@/lib/business";
import { localeMeta, routing } from "@/i18n/routing";
import { pageAlternates } from "@/lib/seo";

const SHARE_IMAGE = "/brand/share.png";

/**
 * Title, description, canonical and hreflang for one page.
 * `ns` is the message namespace holding `metaTitle` and `metaDescription`.
 */
export async function pageMetadata(
  path: string,
  ns: string,
  values?: Record<string, string>,
): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: ns });
  const title = t("metaTitle", values);
  const description = t("metaDescription", values);
  return {
    title,
    description,
    ...pageAlternates(locale, path),
    openGraph: {
      type: "website",
      siteName: business.name,
      locale: localeMeta[locale].og,
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => localeMeta[other].og),
      title: `${title} | ${business.name}`,
      description,
      // Next replaces the layout's openGraph whole, so the share image is
      // repeated here (public/brand/share.png, same file as opengraph-image).
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: business.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${business.name}`,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

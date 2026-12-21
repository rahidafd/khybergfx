import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ur"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** BCP 47 tags used for <html lang>, hreflang and Open Graph. */
export const localeMeta: Record<
  Locale,
  { lang: string; dir: "ltr" | "rtl"; og: string }
> = {
  en: { lang: "en-PK", dir: "ltr", og: "en_PK" },
  ur: { lang: "ur-PK", dir: "rtl", og: "ur_PK" },
};

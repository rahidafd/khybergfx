import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { ActionBar } from "@/components/ActionBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localeMeta, routing, type Locale } from "@/i18n/routing";
import { business, SITE_URL } from "@/lib/business";
import { jsonLdScript, localBusinessJsonLd } from "@/lib/schema";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function currentLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!hasLocale(routing.locales, value)) notFound();
  return value;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s | ${business.name}` },
    description: t("description"),
    applicationName: business.name,
    // Canonical and hreflang are set per page (src/lib/seo.ts).
    openGraph: {
      type: "website",
      siteName: business.name,
      locale: localeMeta[locale].og,
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => localeMeta[other].og),
      title: t("title"),
      description: t("description"),
    },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#17100e" },
  ],
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await currentLocale();
  const { lang, dir } = localeMeta[locale];
  const t = await getTranslations({ locale });

  return (
    <html lang={lang} dir={dir} className={`${fontVariables} overflow-x-clip`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip pb-[calc(var(--bar-height)+env(safe-area-inset-bottom))] sm:pb-0">
        <a href="#main" className="skip-link">
          {t("Nav.skip")}
        </a>
        <NextIntlClientProvider messages={null}>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter />
          <ActionBar />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(
            localBusinessJsonLd(locale, t("Meta.description")),
          )}
        />
      </body>
    </html>
  );
}

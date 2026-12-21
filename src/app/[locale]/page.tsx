import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { WhatsAppIcon, PhoneIcon } from "@/components/icons";
import type { Locale } from "@/i18n/routing";
import { business, links } from "@/lib/business";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageAlternates((await getLocale()) as Locale, "");
}

// Placeholder home so the foundation can be checked. Phase 3.2 replaces it
// with the full Home (hero beside the rate card, groups, order docket).
export default async function HomePage() {
  const t = await getTranslations();
  return (
    <div className="container-page py-16 md:py-24">
      <h1 className="max-w-[16ch] text-display">{t("Home.title")}</h1>
      <p className="mt-6 max-w-[40ch] text-lead text-muted">{t("Home.lead")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          className="btn btn-primary"
          href={links.whatsapp(t("Actions.greeting"))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          {t("Actions.whatsapp")}
        </a>
        <a className="btn btn-secondary" href={links.tel} aria-label={t("Actions.callLabel")}>
          <PhoneIcon />
          {t("Actions.call")} <span lang="en" className="figure">{business.phone.display}</span>
        </a>
      </div>
      <p className="mt-16 max-w-[60ch] border-t border-border pt-4 text-small text-muted">
        {t("Home.draft")}
      </p>
    </div>
  );
}

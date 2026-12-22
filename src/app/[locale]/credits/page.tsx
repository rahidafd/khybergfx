import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/i18n/navigation";
import credits from "@/lib/credits.json";
import { pageMetadata } from "@/lib/page-meta";
import { bySlug } from "@/lib/services";

export const generateMetadata = () => pageMetadata("/credits", "Credits");

export default async function CreditsPage() {
  const t = await getTranslations("Credits");
  const s = await getTranslations("Services");
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <section className="border-t border-border">
        <div className="container-page py-10 md:py-14">
          <ul className="rate-card max-w-[900px]">
            {credits.map((c) => {
              const service = bySlug(c.usedOn);
              return (
                <li key={c.usedOn} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border px-4 py-3">
                  <span>
                    <span className="text-small text-muted">{t("photo")}: </span>
                    {service ? (
                      <Link href={service.href} className="link">
                        {s(`items.${c.usedOn}.name`)}
                      </Link>
                    ) : (
                      c.usedOn
                    )}
                  </span>
                  <span>
                    <span className="text-small text-muted">{t("by")}: </span>
                    <span lang="en">{c.photographer}</span>{" "}
                    <a className="link ms-2" href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {t("viewOn")}
                    </a>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 max-w-[60ch] text-muted">{t("licenseText")}</p>
          <p className="mt-3 max-w-[60ch] text-muted">{t("replace")}</p>
        </div>
      </section>
    </>
  );
}

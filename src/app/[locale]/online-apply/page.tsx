import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { RateRow } from "@/components/RateRow";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-meta";
import { jsonLdScript, serviceJsonLd } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("/online-apply", "OnlineApply");

export default async function OnlineApplyPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("OnlineApply");
  const s = await getTranslations("Services");
  const c = await getTranslations("Common");
  const portals = t.raw("portals") as string[];
  const checklist = t.raw("checklist") as string[];
  const row = "grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceJsonLd({
            locale,
            path: "/online-apply",
            name: s("items.online-apply.name"),
            description: t("metaDescription"),
            fromPrice: 500,
          }),
        )}
      />
      <PageHeader title={t("title")} lead={t("lead")} photo={<Photo name="online-apply" priority />}>
        <WhatsAppButton label={t("ask")} message={s("items.online-apply.wa")} />
      </PageHeader>

      <section aria-labelledby="portals-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="portals-title" className="text-h2 md:col-span-4">
            {t("portalsTitle")}
          </h2>
          <ul className="grid grid-cols-1 gap-x-8 xs:grid-cols-2 md:col-span-8">
            {portals.map((portal) => (
              <li key={portal} className="border-b border-border py-3 font-semibold">
                {/^[A-Z]{3,5}$/.test(portal) ? <span lang="en">{portal}</span> : portal}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="fee-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <div className="md:col-span-4">
            <h2 id="fee-title" className="text-h2">
              {t("feeTitle")}
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="max-w-[60ch]">{t("feeLead")}</p>
            <ul className="rate-card mt-5">
              <RateRow name={s("items.online-apply.options.fee")} price={500} from={false} />
              <RateRow name={t("official")} price={null} priceText={t("officialText")} />
            </ul>
            <p className="mt-4 text-muted">{s("items.online-apply.turnaround")}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="check-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="check-title" className="text-h2 md:col-span-4">
            {t("checkTitle")}
          </h2>
          <div className="md:col-span-8">
            <ul className="grid max-w-[60ch] gap-2 ps-5">
              {checklist.map((item) => (
                <li key={item} className="list-disc ps-1">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] border-s-4 border-accent ps-4">{t("ownNote")}</p>
            <p className="mt-5 max-w-[60ch] text-muted">{t("privacy")}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="more-title" className="text-h3 md:col-span-4">
            {t("more")}
          </h2>
          <div className="flex flex-wrap gap-x-8 md:col-span-8">
            <Link href="/services/cv-resume" className="link inline-flex min-h-11 items-center">
              {t("moreCv")}
            </Link>
            <Link href="/services/composing" className="link inline-flex min-h-11 items-center">
              {t("moreComposing")}
            </Link>
            <Link href="/services" className="link inline-flex min-h-11 items-center">
              {c("allServices")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

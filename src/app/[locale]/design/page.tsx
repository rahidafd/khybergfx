import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { RateRow } from "@/components/RateRow";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-meta";
import { jsonLdScript, serviceJsonLd } from "@/lib/schema";
import { bySlug } from "@/lib/services";

export const generateMetadata = () => pageMetadata("/design", "Design");

export default async function DesignPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Design");
  const s = await getTranslations("Services");
  const design = bySlug("design")!;
  const steps = t.raw("steps") as string[];
  const row = "grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceJsonLd({
            locale,
            path: "/design",
            name: t("title"),
            description: t("metaDescription"),
            fromPrice: 2500,
          }),
        )}
      />
      <PageHeader title={t("title")} lead={t("lead")} photo={<Photo name="design" priority />}>
        <WhatsAppButton label={t("ask")} message={s("items.design.wa")} />
      </PageHeader>

      <section aria-labelledby="packages-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="packages-title" className="text-h2 md:col-span-4">
            {t("packagesTitle")}
          </h2>
          <ul className="rate-card md:col-span-8">
            {design.options.map((o) => (
              <RateRow key={o.key} name={s(`items.design.options.${o.key}`)} price={o.price} from={false} />
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="how-title" className="text-h2 md:col-span-4">
            {t("howTitle")}
          </h2>
          <div className="md:col-span-8">
            <ol className="grid max-w-[60ch] gap-2 ps-5">
              {steps.map((step) => (
                <li key={step} className="list-decimal ps-1">
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 max-w-[60ch] text-muted">{t("payNote")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

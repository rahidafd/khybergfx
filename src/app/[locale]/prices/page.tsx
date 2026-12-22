import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { RateGroup } from "@/components/RateGroup";
import { Stamp } from "@/components/Stamp";
import { groupOrder } from "@/lib/services";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/prices", "Prices");

export default async function PricesPage() {
  const t = await getTranslations("Prices");
  const s = await getTranslations("Services");
  const pay = t.raw("pay") as string[];
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="container-page border-t border-border py-10 md:py-14">
        <div className="relative">
          <div className="rate-card pb-4">
            <Stamp className="absolute -top-5 end-4 z-10">{t("stamp")}</Stamp>
            {groupOrder.map((group, i) => (
              <section key={group} aria-labelledby={`${group}-title`} className={i === 0 ? "pt-8" : "pt-8"}>
                <h2 id={`${group}-title`} className="px-4 text-h2">
                  {s(`groups.${group}.name`)}
                </h2>
                <div className="mt-2">
                  <RateGroup group={group} detail />
                </div>
              </section>
            ))}
          </div>
        </div>
        <p className="mt-4 max-w-[60ch] text-small text-muted">{t("officialExtra")}</p>
      </div>
      <section aria-labelledby="pay-title" className="border-t border-border">
        <div className="container-page grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14">
          <h2 id="pay-title" className="text-h2 md:col-span-4">
            {t("payTitle")}
          </h2>
          <div className="md:col-span-8">
            <ul className="grid max-w-[60ch] gap-2 ps-5">
              {pay.map((line) => (
                <li key={line} className="list-disc ps-1">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] text-muted">{t("pickup")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

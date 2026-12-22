import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { RateGroup } from "@/components/RateGroup";
import { Link } from "@/i18n/navigation";
import { groupOrder } from "@/lib/services";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/services", "Services");

export default async function ServicesPage() {
  const t = await getTranslations("Services");
  const c = await getTranslations("Common");
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      {groupOrder.map((group) => (
        <section key={group} id={group} aria-labelledby={`${group}-title`} className="border-t border-border">
          <div className="container-page grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14">
            <div className="md:col-span-4">
              <h2 id={`${group}-title`} className="text-h2">
                {t(`groups.${group}.name`)}
              </h2>
              <p className="mt-4 max-w-[36ch] text-muted">{t(`groups.${group}.text`)}</p>
            </div>
            <div className="rate-card md:col-span-8">
              <RateGroup group={group} />
            </div>
          </div>
        </section>
      ))}
      <div className="container-page border-t border-border py-8">
        <Link href="/prices" className="link inline-flex min-h-11 items-center">
          {c("allPrices")}
        </Link>
      </div>
    </>
  );
}

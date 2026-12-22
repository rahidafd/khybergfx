import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { easypaisa } from "@/lib/business";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/easypaisa", "Easypaisa");

// Safe wording from docs/PLAN.md: no logo, no "agent" or "authorized", official
// charges only, never ask for PIN or OTP, helpline, State Bank complaints,
// and the "independent shop, not a bank" disclaimer.
export default async function EasypaisaPage() {
  const t = await getTranslations("Easypaisa");
  const s = await getTranslations("Services");
  const help = t.raw("help") as string[];
  const row = "grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14";

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")}>
        <WhatsAppButton label={t("ask")} message={s("items.easypaisa.wa")} />
      </PageHeader>

      <section aria-labelledby="help-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="help-title" className="text-h2 md:col-span-4">
            {t("helpTitle")}
          </h2>
          <ul className="grid max-w-[60ch] gap-2 ps-5 md:col-span-8">
            {help.map((item) => (
              <li key={item} className="list-disc ps-1">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="charges-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="charges-title" className="text-h2 md:col-span-4">
            {t("chargesTitle")}
          </h2>
          <div className="md:col-span-8">
            <p className="max-w-[60ch]">{t("charges")}</p>
            <a className="link mt-2 inline-flex min-h-11 items-center" href={easypaisa.site} target="_blank" rel="noopener noreferrer">
              {t("chargesLink")}
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="safe-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="safe-title" className="text-h2 md:col-span-4">
            {t("safeTitle")}
          </h2>
          <div className="md:col-span-8">
            <p className="max-w-[60ch] border-s-4 border-accent ps-4 font-semibold">{t("safe")}</p>
            <h3 className="mt-8 text-h3">{t("helplineTitle")}</h3>
            <p className="mt-3 max-w-[60ch]">
              {t("helpline")}{" "}
              <a className="link whitespace-nowrap" href="tel:3737" lang="en" dir="ltr">
                {easypaisa.helpline.short}
              </a>{" "}
              /{" "}
              <a className="link whitespace-nowrap" href={easypaisa.helpline.tel} lang="en" dir="ltr">
                {easypaisa.helpline.long}
              </a>
            </p>
            <p className="mt-3 max-w-[60ch]">
              {t("complaint")}{" "}
              <a className="link" href={easypaisa.complaints.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr">
                {easypaisa.complaints.host}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container-page py-8">
          <p className="max-w-[60ch] text-muted">{t("disclaimer")}</p>
        </div>
      </section>
    </>
  );
}

import { getTranslations } from "next-intl/server";
import { MapOnTap } from "@/components/MapOnTap";
import { OrderDocket } from "@/components/OrderDocket";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PhoneIcon, PinIcon, ClockIcon } from "@/components/icons";
import { business, links } from "@/lib/business";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/contact", "Contact");

export default async function ContactPage() {
  const t = await getTranslations("Contact");
  const a = await getTranslations("Actions");
  const f = await getTranslations("Footer");
  const m = await getTranslations("Map");
  const row = "grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14";

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")}>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton label={a("whatsapp")} message={a("greeting")} />
          <a className="btn btn-secondary" href={links.tel} aria-label={a("callLabel")}>
            <PhoneIcon />
            {a("call")} <span lang="en" className="figure">{business.phone.display}</span>
          </a>
        </div>
      </PageHeader>

      <section aria-label={t("addressTitle")} className="border-t border-border">
        <div className={`container-page ${row}`}>
          <div className="md:col-span-4">
            <h2 className="text-h2">{t("addressTitle")}</h2>
          </div>
          <address className="grid gap-4 not-italic md:col-span-8">
            <p className="flex items-start gap-3">
              <PinIcon className="mt-0.5 shrink-0 text-accent" />
              <span lang="en" dir="ltr">
                {business.name}
                <br />
                {business.address.full}
              </span>
            </p>
            <p className="flex items-start gap-3">
              <ClockIcon className="mt-0.5 shrink-0 text-accent" />
              <span>{f("hours")}</span>
            </p>
            <p className="flex items-start gap-3">
              <PhoneIcon className="mt-0.5 shrink-0 text-accent" />
              <span>
                {t("phoneTitle")}:{" "}
                <a className="link" href={links.tel} lang="en" dir="ltr">
                  <span className="figure">{business.phone.display}</span>
                </a>
              </span>
            </p>
            <p className="max-w-[60ch] text-muted">{t("payNote")}</p>
          </address>
        </div>
      </section>

      <section aria-labelledby="map-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="map-title" className="text-h2 md:col-span-4">
            {t("mapTitle")}
          </h2>
          <div className="md:col-span-8">
            <MapOnTap show={m("show")} title={m("title")} openLabel={a("directionsLabel")} />
          </div>
        </div>
      </section>

      <section id="order" aria-labelledby="order-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <div className="md:col-span-5">
            <h2 id="order-title" className="text-h2">
              {t("orderTitle")}
            </h2>
            <p className="mt-4 max-w-[40ch] text-muted">{t("orderLead")}</p>
          </div>
          <div className="md:col-span-7">
            <OrderDocket />
          </div>
        </div>
      </section>
    </>
  );
}

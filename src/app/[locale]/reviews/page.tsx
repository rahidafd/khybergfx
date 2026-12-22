import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { googleReviewUrl, links } from "@/lib/business";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/reviews", "Reviews");

// No reviews or ratings are shown here until real ones are curated (Phase 4).
// The button goes to the direct Google review link once Rahid has one;
// until then it opens the shop on Google Maps.
export default async function ReviewsPage() {
  const t = await getTranslations("Reviews");
  const href = googleReviewUrl ?? links.map;
  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />
      <section aria-labelledby="ask-title" className="border-t border-border">
        <div className="container-page grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14">
          <h2 id="ask-title" className="text-h2 md:col-span-4">
            {t("askTitle")}
          </h2>
          <div className="md:col-span-8">
            <p className="max-w-[60ch]">{t("askText")}</p>
            <a className="btn btn-primary mt-6" href={href} target="_blank" rel="noopener noreferrer">
              {googleReviewUrl ? t("button") : t("buttonMaps")}
            </a>
            {googleReviewUrl ? null : <p className="mt-4 max-w-[60ch] text-muted">{t("howTo")}</p>}
            <p className="mt-6 max-w-[60ch] text-muted">{t("later")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

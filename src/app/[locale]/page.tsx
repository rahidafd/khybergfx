import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { MapOnTap } from "@/components/MapOnTap";
import { OpenNow } from "@/components/OpenNow";
import { OrderDocket } from "@/components/OrderDocket";
import { RateGroup } from "@/components/RateGroup";
import { RateRow } from "@/components/RateRow";
import { Stamp } from "@/components/Stamp";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PhoneIcon, PinIcon } from "@/components/icons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { business, links } from "@/lib/business";
import { pageAlternates } from "@/lib/seo";
import { bySlug, groupOrder } from "@/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  return pageAlternates((await getLocale()) as Locale, "");
}

const QUICK = ["business-cards", "mugs", "document-printing", "id-cards"] as const;
const GROUP_LINKS = { print: "/services#print", forms: "/online-apply", easypaisa: "/easypaisa" } as const;

export default async function HomePage() {
  const t = await getTranslations("Home");
  const a = await getTranslations("Actions");
  const s = await getTranslations("Services");
  const m = await getTranslations("Map");
  const steps = t.raw("steps") as { title: string; text: string }[];

  return (
    <>
      {/* 1. Hero: the promise, the two actions, today's hours, and four prices. */}
      <section aria-labelledby="hero-title" className="container-page grid gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-7">
          <h1 id="hero-title" className="max-w-[16ch] text-display">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-[40ch] text-lead text-muted">{t("lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton label={a("whatsapp")} message={a("greeting")} />
            <a className="btn btn-secondary" href={links.tel} aria-label={a("callLabel")}>
              <PhoneIcon />
              {a("call")} <span lang="en" className="figure">{business.phone.display}</span>
            </a>
          </div>
          <div className="mt-8 grid gap-2">
            <OpenNow base={t("hoursBase")} open={t("open")} closed={t("closed")} />
            <p className="flex items-start gap-3 text-muted">
              <PinIcon className="mt-0.5 shrink-0 text-accent" />
              <span lang="en" dir="ltr">
                {business.address.street}, {business.address.locality}
              </span>
            </p>
          </div>
        </div>

        <div className="md:col-span-5">
          <section aria-labelledby="quick-title" className="rate-card">
            <h2 id="quick-title" className="px-4 pt-5 text-h3">
              {t("quickTitle")}
            </h2>
            <ul className="mt-2">
              {QUICK.map((slug) => {
                const item = bySlug(slug)!;
                return (
                  <RateRow
                    key={slug}
                    href={item.href}
                    name={s(`items.${slug}.name`)}
                    note={s(`items.${slug}.note`)}
                    price={item.options[0].price}
                  />
                );
              })}
            </ul>
            <Link href="/prices" className="link flex min-h-12 items-center px-4">
              {t("quickLink")}
            </Link>
          </section>
        </div>
      </section>

      {/* 2. The three groups. */}
      <section aria-labelledby="groups-title" className="border-t border-border">
        <div className="container-page py-12 md:py-16">
          <h2 id="groups-title" className="text-h2">
            {t("groupsTitle")}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            {(["print", "forms", "easypaisa"] as const).map((group) => (
              <div key={group} className="border-t-2 border-fg pt-4">
                <h3 className="text-h3">{s(`groups.${group}.name`)}</h3>
                <p className="mt-3 text-muted">{s(`groups.${group}.text`)}</p>
                <Link href={GROUP_LINKS[group]} className="link mt-2 inline-flex min-h-11 items-center">
                  {s(`groups.${group}.link`)}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The rate card, with the one stamp. */}
      <section aria-labelledby="rate-title" className="border-t border-border">
        <div className="container-page py-12 md:py-16">
          <div className="grid gap-4 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <h2 id="rate-title" className="text-h2">
                {t("rateTitle")}
              </h2>
              <p className="mt-4 max-w-[36ch] text-muted">{t("rateLead")}</p>
              <Link href="/prices" className="link mt-2 inline-flex min-h-11 items-center">
                {t("quickLink")}
              </Link>
            </div>
            <div className="relative md:col-span-8">
              <div className="rate-card pb-2">
                <Stamp className="absolute -top-5 end-4 z-10">{t("stamp")}</Stamp>
                {groupOrder
                  .filter((g) => g !== "design")
                  .map((group, i) => (
                    <div key={group} className={i === 0 ? "pt-8" : "pt-6"}>
                      <h3 className="px-4 text-h3">{s(`groups.${group}.name`)}</h3>
                      <div className="mt-2">
                        <RateGroup group={group} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How to order. */}
      <section aria-labelledby="how-title" className="border-t border-border">
        <div className="container-page py-12 md:py-16">
          <h2 id="how-title" className="text-h2">
            {t("howTitle")}
          </h2>
          <p className="mt-4 max-w-[50ch] text-muted">{t("howLead")}</p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-fg pt-4">
                <span lang="en" className="figure block text-h2 font-semibold" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-h3">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Map, loaded on tap. */}
      <section aria-labelledby="map-title" className="border-t border-border">
        <div className="container-page grid gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
          <div className="md:col-span-4">
            <h2 id="map-title" className="text-h2">
              {t("mapTitle")}
            </h2>
            <p className="mt-4 max-w-[36ch] text-muted">{t("mapLead")}</p>
          </div>
          <div className="md:col-span-8">
            <MapOnTap show={m("show")} title={m("title")} openLabel={a("directionsLabel")} />
          </div>
        </div>
      </section>

      {/* 6. Order docket. */}
      <section id="order" aria-labelledby="order-title" className="border-t border-border">
        <div className="container-page grid gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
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

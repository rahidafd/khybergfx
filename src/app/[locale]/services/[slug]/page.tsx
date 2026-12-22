import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { hasPhoto, Photo } from "@/components/Photo";
import { RateRow } from "@/components/RateRow";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/page-meta";
import { jsonLdScript, serviceJsonLd } from "@/lib/schema";
import { bySlug, servicePageSlugs } from "@/lib/services";

export function generateStaticParams() {
  return servicePageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = bySlug(slug);
  if (!service || !servicePageSlugs.includes(slug)) return {};
  const t = await getTranslations("Services");
  const base = await pageMetadata(`/services/${slug}`, "Services.page", {
    name: t(`items.${slug}.name`),
  });
  return { ...base, description: t(`items.${slug}.intro`) };
}

// Every slug is known at build time (generateStaticParams), so the build
// prerenders each page in full. The Suspense boundary only satisfies the
// dev-time instant-navigation check on the `params` access.
export default function ServicePage(props: PageProps<"/[locale]/services/[slug]">) {
  return (
    <Suspense fallback={null}>
      <ServiceContent params={props.params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/[locale]/services/[slug]">["params"] }) {
  const { slug } = await params;
  const service = bySlug(slug);
  if (!service || !servicePageSlugs.includes(slug)) notFound();

  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Services");
  const c = await getTranslations("Common");
  const name = t(`items.${slug}.name`);
  const intro = t(`items.${slug}.intro`);
  const send = t.raw("page.send") as string[];
  const turnaround = service.turnaround ? t(`items.${slug}.turnaround`) : "";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceJsonLd({
            locale,
            path: service.href,
            name,
            description: intro,
            fromPrice: service.options[0].price,
          }),
        )}
      />
      <PageHeader
        title={name}
        lead={intro}
        photo={hasPhoto(slug) ? <Photo name={slug} priority /> : undefined}
      >
        <WhatsAppButton label={t("page.ask", { name })} message={t(`items.${slug}.wa`)} />
      </PageHeader>

      <section aria-labelledby="price-title" className="border-t border-border">
        <div className="container-page grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14">
          <h2 id="price-title" className="text-h2 md:col-span-4">
            {t("page.priceHeading")}
          </h2>
          <div className="md:col-span-8">
            <ul className="rate-card">
              {service.options.map((o) => (
                <RateRow
                  key={o.key}
                  name={t(`items.${slug}.options.${o.key}`)}
                  note={o.key === service.options[0].key ? t(`items.${slug}.note`) || undefined : undefined}
                  price={o.price}
                />
              ))}
            </ul>
            {turnaround ? (
              <p className="mt-4">
                <strong className="font-semibold">{t("page.turnaroundHeading")}: </strong>
                {turnaround}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="send-title" className="border-t border-border">
        <div className="container-page grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14">
          <h2 id="send-title" className="text-h2 md:col-span-4">
            {t("page.sendHeading")}
          </h2>
          <div className="md:col-span-8">
            <ul className="grid max-w-[60ch] gap-2 ps-5">
              {send.map((line) => (
                <li key={line} className="list-disc ps-1">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] text-muted">{t("page.proof")}</p>
            <div className="mt-4 flex flex-wrap gap-x-6">
              <Link href="/#how-title" className="link inline-flex min-h-11 items-center">
                {t("page.orderLink")}
              </Link>
              <Link href="/services" className="link inline-flex min-h-11 items-center">
                {c("allServices")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

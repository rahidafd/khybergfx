import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => pageMetadata("/about", "About");

export default async function AboutPage() {
  const t = await getTranslations("About");
  const aims = t.raw("aims") as { title: string; text: string }[];
  const work = t.raw("work") as string[];
  const row = "grid gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14";

  return (
    <>
      <PageHeader title={t("title")} lead={t("lead")} />

      <section aria-labelledby="aim-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="aim-title" className="text-h2 md:col-span-4">
            {t("aimTitle")}
          </h2>
          <div className="grid gap-6 md:col-span-8">
            {aims.map((aim) => (
              <div key={aim.title} className="border-t-2 border-fg pt-4">
                <h3 className="text-h3">{aim.title}</h3>
                <p className="mt-2 max-w-[60ch] text-muted">{aim.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="work-title" className="border-t border-border">
        <div className={`container-page ${row}`}>
          <h2 id="work-title" className="text-h2 md:col-span-4">
            {t("workTitle")}
          </h2>
          <div className="md:col-span-8">
            <ul className="grid max-w-[60ch] gap-2 ps-5">
              {work.map((line) => (
                <li key={line} className="list-disc ps-1">
                  {line}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="link mt-5 inline-flex min-h-11 items-center">
              {t("visit")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

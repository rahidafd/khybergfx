import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <div className="container-page py-16 md:py-24">
      <h1 className="text-h2">{t("title")}</h1>
      <p className="mt-4 max-w-[60ch] text-muted">{t("body")}</p>
      <Link href="/" className="link mt-6 inline-flex min-h-11 items-center">
        {t("home")}
      </Link>
    </div>
  );
}

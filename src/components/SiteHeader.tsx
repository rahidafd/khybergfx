import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { business, links } from "@/lib/business";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { navItems } from "./nav-items";

export async function SiteHeader() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const items = navItems.map((item) => ({ href: item.href, label: t(`Nav.${item.key}`) }));
  const whatsappHref = links.whatsapp(t("Actions.greeting"));
  const other: Locale = locale === "en" ? "ur" : "en";

  return (
    <header className="border-b border-border">
      <div className="container-page flex min-h-18 items-center gap-3 py-2 md:min-h-20">
        <Link href="/" className="me-auto shrink-0 rounded-control" aria-label={t("Nav.home")}>
          <Image
            src="/brand/logo.webp"
            alt=""
            width={480}
            height={245}
            priority
            sizes="(min-width: 1024px) 110px, 90px"
            className="h-11 w-auto rounded-control md:h-14"
          />
        </Link>

        <nav aria-label={t("Nav.label")} className="hidden md:block">
          <NavLinks
            items={items}
            className="flex items-center gap-1"
            linkClassName="inline-flex min-h-11 items-center px-3 text-fg no-underline hover:underline aria-[current=page]:text-accent-ink aria-[current=page]:underline"
          />
        </nav>

        <LocaleSwitch
          target={other}
          label={t("Locale.switchTo")}
          ariaLabel={t("Locale.switchLabel")}
        />

        <a
          href={links.tel}
          className="hidden min-h-11 items-center gap-2 px-2 text-fg no-underline hover:underline lg:inline-flex"
          aria-label={t("Actions.callLabel")}
        >
          <PhoneIcon />
          <span lang="en" className="figure">{business.phone.display}</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary hidden sm:inline-flex"
          aria-label={t("Actions.whatsappLabel")}
        >
          <WhatsAppIcon />
          {t("Actions.whatsapp")}
        </a>

        <MobileMenu
          items={items}
          labels={{
            open: t("Nav.menuOpen"),
            close: t("Nav.menuClose"),
            menu: t("Nav.menu"),
            whatsapp: t("Actions.whatsapp"),
            call: t("Actions.call"),
          }}
          whatsappHref={whatsappHref}
          telHref={links.tel}
          phoneDisplay={business.phone.display}
        />
      </div>
    </header>
  );
}

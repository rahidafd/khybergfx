import { getTranslations } from "next-intl/server";
import { business, links } from "@/lib/business";
import { ClockIcon, FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";
import { NavLinks } from "./NavLinks";
import { footerExtraItems, navItems } from "./nav-items";

// Name, address and phone are printed exactly as in the business brief,
// in English on both languages, so they match Google and Facebook.
export async function SiteFooter() {
  const t = await getTranslations();
  const items = [...navItems, ...footerExtraItems].map((item) => ({ href: item.href, label: t(`Nav.${item.key}`) }));
  const row = "flex items-start gap-3";

  return (
    <footer id="contact-details" className="mt-24 border-t-2 border-fg bg-surface">
      <div className="container-page grid gap-12 py-12 sm:grid-cols-2 md:grid-cols-12 md:py-16">
        <section aria-labelledby="footer-visit" className="md:col-span-5">
          <h2 id="footer-visit" className="text-h3">
            {t("Footer.visit")}
          </h2>
          <address className="mt-4 grid gap-4 not-italic">
            <p className={row}>
              <PinIcon className="mt-0.5 shrink-0 text-accent" />
              <span lang="en" dir="ltr">
                {business.name}
                <br />
                {business.address.full}
              </span>
            </p>
            <p className={row}>
              <ClockIcon className="mt-0.5 shrink-0 text-accent" />
              <span>{t("Footer.hours")}</span>
            </p>
          </address>
          <a className="link mt-4 inline-flex min-h-11 items-center" href={links.map} target="_blank" rel="noopener noreferrer">
            {t("Footer.openMap")}
          </a>
        </section>

        <section aria-labelledby="footer-talk" className="md:col-span-4">
          <h2 id="footer-talk" className="text-h3">
            {t("Footer.talk")}
          </h2>
          <p className="mt-4 text-muted">{t("Footer.whatsappLine")}</p>
          <ul className="mt-2 grid gap-1">
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-3 text-fg no-underline hover:underline"
                href={links.whatsapp(t("Actions.greeting"))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("Actions.whatsappLabel")}, ${business.phone.display}`}
              >
                <WhatsAppIcon className="text-accent" />
                <span lang="en" className="figure">{business.phone.display}</span>
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-3 text-fg no-underline hover:underline"
                href={links.tel}
                aria-label={t("Actions.callLabel")}
              >
                <PhoneIcon className="text-accent" />
                <span lang="en" className="figure">{business.phone.display}</span>
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-follow" className="md:col-span-3">
          <h2 id="footer-follow" className="text-h3">
            {t("Footer.follow")}
          </h2>
          <ul className="mt-4 grid gap-1">
            <li>
              <a className="inline-flex min-h-11 items-center gap-3 text-fg no-underline hover:underline" href={business.profiles.facebook} target="_blank" rel="noopener noreferrer">
                <FacebookIcon className="text-accent" />
                <span lang="en">Facebook</span>
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center gap-3 text-fg no-underline hover:underline" href={business.profiles.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon className="text-accent" />
                <span lang="en">Instagram</span>
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-small text-muted">{t("Footer.since")}</p>
          <nav aria-label={t("Nav.footerLabel")}>
            <NavLinks
              items={items}
              className="flex flex-wrap gap-x-2"
              linkClassName="inline-flex min-h-11 items-center px-1 text-small text-muted underline decoration-border underline-offset-4 hover:text-fg"
            />
          </nav>
        </div>
      </div>
    </footer>
  );
}

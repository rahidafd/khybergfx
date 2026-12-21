import { getTranslations } from "next-intl/server";
import { links } from "@/lib/business";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

// Phones only: three equal actions fixed to the bottom (DESIGN.md Layout).
// Replaces the old floating WhatsApp bubble.
export async function ActionBar() {
  const t = await getTranslations("Actions");
  const item =
    "flex min-h-(--bar-height) flex-col items-center justify-center gap-0.5 text-small font-semibold no-underline";

  return (
    <nav
      aria-label={t("barLabel")}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-raised pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="grid grid-cols-3">
        <li>
          <a
            href={links.whatsapp(t("greeting"))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("whatsappLabel")}
            className={`${item} bg-accent text-accent-fg active:bg-accent-hover`}
          >
            <WhatsAppIcon size={22} />
            {t("whatsapp")}
          </a>
        </li>
        <li>
          <a href={links.tel} aria-label={t("callLabel")} className={`${item} text-fg active:bg-surface`}>
            <PhoneIcon size={22} />
            {t("call")}
          </a>
        </li>
        <li>
          <a
            href={links.directions}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("directionsLabel")}
            className={`${item} text-accent-ink active:bg-surface`}
          >
            <PinIcon size={22} />
            {t("directions")}
          </a>
        </li>
      </ul>
    </nav>
  );
}

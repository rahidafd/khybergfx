import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { byGroup, type GroupKey } from "@/lib/services";
import { RateRow } from "./RateRow";

/**
 * One group of the rate card.
 * Summary: one line per service, starting price on the right, row links to the page.
 * Detail: every option of every service on its own line (Prices page).
 */
export async function RateGroup({ group, detail = false }: { group: GroupKey; detail?: boolean }) {
  const t = await getTranslations("Services");
  const c = await getTranslations("Common");
  const items = byGroup(group);

  if (!detail) {
    return (
      <ul>
        {items.map((s) => (
          <RateRow
            key={s.slug}
            href={s.href}
            name={t(`items.${s.slug}.name`)}
            note={t(`items.${s.slug}.note`) || undefined}
            price={s.options[0].price}
            priceText={s.group === "easypaisa" ? c("officialOnly") : undefined}
            extra={s.plusOfficialFee ? c("plusOfficial") : undefined}
          />
        ))}
      </ul>
    );
  }

  return (
    <ul>
      {items.map((s) => {
        const turnaround = s.turnaround ? t(`items.${s.slug}.turnaround`) : "";
        // One option: a single linked line, no heading above it.
        if (s.options.length === 1) {
          const note = [t(`items.${s.slug}.note`), turnaround].filter(Boolean).join(". ");
          return (
            <RateRow
              key={s.slug}
              href={s.href}
              name={t(`items.${s.slug}.name`)}
              note={note || undefined}
              price={s.options[0].price}
              priceText={s.group === "easypaisa" ? c("officialOnly") : undefined}
              extra={s.plusOfficialFee ? c("plusOfficial") : undefined}
            />
          );
        }
        return (
          <li key={s.slug} className="pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-4 pt-3">
              <h4 className="text-h3">
                <Link href={s.href} className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg">
                  {t(`items.${s.slug}.name`)}
                </Link>
              </h4>
              {turnaround ? <p className="text-small text-muted">{turnaround}</p> : null}
            </div>
            <ul>
              {s.options.map((o) => (
                <RateRow
                  key={o.key}
                  name={t(`items.${s.slug}.options.${o.key}`)}
                  note={s.slug === "document-printing" ? c("perPage") : undefined}
                  price={o.price}
                  from={s.group !== "design"}
                  priceText={s.group === "easypaisa" ? c("officialOnly") : undefined}
                  extra={s.plusOfficialFee ? c("plusOfficial") : undefined}
                />
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

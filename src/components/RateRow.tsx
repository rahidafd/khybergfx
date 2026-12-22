import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { rs } from "@/lib/services";

type Props = {
  name: string;
  note?: string;
  /** Starting price in rupees; null shows "Ask for a price on WhatsApp". */
  price: number | null;
  /** Shown instead of the figure, for example "Official charges only". */
  priceText?: string;
  /** Show "from" before the figure. */
  from?: boolean;
  href?: string;
  /** "plus the official fee" under the figure. */
  extra?: string;
};

// One line of the rate card: name left, price right in tabular figures.
// A row with an href is a link and the whole row is the target.
export async function RateRow({ name, note, price, priceText, from = true, href, extra }: Props) {
  const t = await getTranslations("Common");
  const body = (
    <>
      <span className="min-w-0">
        <span className="rate-name">{name}</span>
        {note ? <span className="rate-note">{note}</span> : null}
      </span>
      <span className="rate-price">
        {priceText ? (
          <span className="text-small">{priceText}</span>
        ) : price === null ? (
          <span className="text-small text-muted">{t("askPrice")}</span>
        ) : (
          <>
            {from ? <span className="text-small text-muted">{t("from")} </span> : null}
            <span lang="en" className="figure font-semibold">
              {rs(price)}
            </span>
          </>
        )}
        {extra ? <span className="rate-note">{extra}</span> : null}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <Link href={href} className="rate-row">
          {body}
        </Link>
      ) : (
        <div className="rate-row">{body}</div>
      )}
    </li>
  );
}

"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

// Links to the same page in the other language.
export function LocaleSwitch({
  target,
  label,
  ariaLabel,
}: {
  target: Locale;
  label: string;
  ariaLabel: string;
}) {
  const pathname = usePathname();
  const isUrdu = target === "ur";
  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={isUrdu ? "ur-PK" : "en-PK"}
      lang={isUrdu ? "ur" : "en"}
      dir={isUrdu ? "rtl" : "ltr"}
      aria-label={ariaLabel}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-3 text-fg underline decoration-border decoration-1 underline-offset-4 hover:decoration-fg ${
        isUrdu ? "text-lead" : "text-body"
      }`}
    >
      {label}
    </Link>
  );
}

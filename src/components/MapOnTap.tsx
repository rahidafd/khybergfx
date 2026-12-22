"use client";

import { useState } from "react";
import { business, links } from "@/lib/business";
import { PinIcon } from "./icons";

// The map is an iframe, so it loads only after a tap (DESIGN.md Empty,
// loading, error). Until then, and if it fails, the address and the Google
// Maps link stay on the page.
export function MapOnTap({
  show,
  title,
  openLabel,
}: {
  show: string;
  title: string;
  openLabel: string;
}) {
  const [shown, setShown] = useState(false);
  const src = `https://www.google.com/maps?q=${business.geo.lat},${business.geo.lng}&z=17&output=embed`;

  return (
    <div>
      <div className="relative aspect-4/3 overflow-hidden rounded-image border border-border bg-surface sm:aspect-16/9">
        {shown ? (
          <iframe
            title={title}
            src={src}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-6 text-center">
            <PinIcon size={32} className="text-accent" />
            <address className="max-w-[34ch] not-italic text-muted" lang="en" dir="ltr">
              {business.name}
              <br />
              {business.address.full}
            </address>
            <button type="button" className="btn btn-secondary" onClick={() => setShown(true)}>
              {show}
            </button>
          </div>
        )}
      </div>
      <a className="link mt-2 inline-flex min-h-11 items-center" href={links.map} target="_blank" rel="noopener noreferrer">
        {openLabel}
      </a>
    </div>
  );
}

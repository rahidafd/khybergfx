"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { NavLinks } from "./NavLinks";
import type { NavItem } from "./nav-items";

type Labels = {
  open: string;
  close: string;
  menu: string;
  whatsapp: string;
  call: string;
};

// The only overlay on the site: a full-height sheet from the inline-end side.
// Focus is trapped while it is open and returned to the button on close.
export function MobileMenu({
  items,
  labels,
  whatsappHref,
  telHref,
  phoneDisplay,
}: {
  items: NavItem[];
  labels: Labels;
  whatsappHref: string;
  telHref: string;
  phoneDisplay: string;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const sheetId = useId();

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const focusables = () =>
      Array.from(
        sheet?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-secondary md:hidden"
        aria-expanded={open}
        aria-controls={sheetId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon />
      </button>

      <div
        className="fixed inset-0 z-40 bg-bg/80 md:hidden"
        data-open={open}
        aria-hidden="true"
        hidden={!open}
        onClick={() => close(false)}
      />

      <div
        ref={sheetRef}
        id={sheetId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-open={open}
        className="invisible fixed inset-y-0 end-0 z-50 flex w-[min(22rem,88vw)] translate-x-full flex-col bg-raised transition-[translate,visibility] duration-(--dur-slow) ease-out data-[open=true]:visible data-[open=true]:translate-x-0 rtl:-translate-x-full rtl:data-[open=true]:translate-x-0 md:hidden"
      >
        <div className="flex items-center justify-between border-b border-border px-(--gutter) py-3">
          <p id={titleId} className="text-small text-muted">
            {labels.menu}
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            aria-label={labels.close}
            onClick={() => close()}
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-labelledby={titleId} className="flex-1 overflow-y-auto px-(--gutter) py-4">
          <NavLinks
            items={items}
            className="divide-y divide-border"
            linkClassName="flex min-h-14 items-center text-h3 text-fg no-underline aria-[current=page]:text-accent-ink aria-[current=page]:underline"
            onNavigate={() => close(false)}
          />
        </nav>

        <div className="grid gap-3 border-t border-border px-(--gutter) pt-4 pb-[calc(16px+env(safe-area-inset-bottom))]">
          <a className="btn btn-primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {labels.whatsapp}
          </a>
          <a className="btn btn-secondary" href={telHref}>
            <PhoneIcon />
            {labels.call} <span lang="en" className="figure">{phoneDisplay}</span>
          </a>
        </div>
      </div>
    </>
  );
}

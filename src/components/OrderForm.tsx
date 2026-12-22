"use client";

import { useEffect, useRef, useState } from "react";
import { links } from "@/lib/business";
import { AlertIcon, LockIcon, WhatsAppIcon } from "./icons";

// Ported from khyber-graphics.html: same validation, same message, same
// "Nothing is sent until you tap Send in WhatsApp" promise. The message the
// shop reads is always in English; the page around it is localized.

export type OrderFormText = {
  head: string;
  required: string;
  name: string;
  phone: string;
  phoneExample: string;
  service: string;
  choose: string;
  quantity: string;
  quantityExample: string;
  neededBy: string;
  neededHint: string;
  details: string;
  detailsExample: string;
  submit: string;
  note: string;
  ready: string;
  readyLink: string;
  noscript: string;
  noscriptLink: string;
  errName: string;
  errPhone: string;
  errQuantity: string;
  errDate: string;
  errBoth: string;
  errCheck: string;
};

export type ServiceChoice = { value: string; label: string };

type Errors = { name: string; phone: string; quantity: string; date: string; form: string };
const NO_ERRORS: Errors = { name: "", phone: "", quantity: "", date: "", form: "" };

function todayInKarachi(): string {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function FieldError({ id, message }: { id: string; message: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-small text-error">
      <AlertIcon size={18} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export function OrderForm({
  text,
  choices,
  helpValue,
}: {
  text: OrderFormText;
  choices: ServiceChoice[];
  /** The "Help me choose" value sent in the message. */
  helpValue: string;
}) {
  const [errors, setErrors] = useState<Errors>(NO_ERRORS);
  const [waUrl, setWaUrl] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayInKarachi();
  }, []);

  function clear(field: keyof Errors) {
    setErrors((prev) => ({ ...prev, [field]: "", form: "" }));
    setWaUrl("");
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWaUrl("");
    const form = event.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const name = field("name");
    const phone = field("phone");
    const quantity = field("quantity");
    const date = field("neededBy");
    const service = form.elements.namedItem("service") as HTMLSelectElement;
    const details = form.elements.namedItem("details") as HTMLTextAreaElement;

    const nameValue = name.value.trim();
    const phoneValue = phone.value.trim();
    const normalizedPhone = phoneValue.replace(/[\s()-]/g, "");
    const phoneValid = /^(?:03\d{9}|\+?923\d{9}|0[1-9]\d{8,10}|\+?[1-9]\d{9,14})$/.test(normalizedPhone);
    const quantityValid =
      !quantity.validity.badInput &&
      (quantity.value === "" || (/^[1-9]\d*$/.test(quantity.value) && Number(quantity.value) <= 1_000_000));
    const dateValid =
      !date.validity.badInput && (!date.value || (date.validity.valid && date.value >= todayInKarachi()));

    const next: Errors = {
      name: nameValue ? "" : text.errName,
      phone: phoneValid ? "" : text.errPhone,
      quantity: quantityValid ? "" : text.errQuantity,
      date: dateValid ? "" : text.errDate,
      form: "",
    };

    if (!nameValue || !phoneValid || !quantityValid || !dateValid) {
      next.form = !nameValue && !phoneValid ? text.errBoth : text.errCheck;
      setErrors(next);
      (!nameValue ? name : !phoneValid ? phone : !quantityValid ? quantity : date).focus();
      return;
    }
    setErrors(NO_ERRORS);

    const message = [
      "Assalam o Alaikum, Khyber Graphics! I would like to place an order.",
      "",
      `Name: ${nameValue}`,
      `Phone: ${phoneValue}`,
      `Service: ${service.value || helpValue}`,
      `Quantity: ${quantity.value || "To be discussed"}`,
      `Needed by: ${date.value || "To be discussed"}`,
      `Details: ${details.value.trim() || "To be discussed"}`,
    ].join("\n");
    const url = links.whatsapp(message);
    setWaUrl(url);
    // Opens once, from the user's own tap. The link below is the fallback.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rate-card px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
        <h3 className="text-h3">{text.head}</h3>
        <p className="text-small text-muted">{text.required}</p>
      </div>

      {errors.form ? (
        <p role="alert" className="mt-5 flex items-start gap-2 border-s-4 border-error bg-bg px-4 py-3 text-error">
          <AlertIcon size={22} className="mt-0.5 shrink-0" />
          <span>{errors.form}</span>
        </p>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="order-name">
            {text.name} <span className="text-accent-ink">*</span>
          </label>
          <input
            id="order-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className="field-input"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "order-name-error" : undefined}
            onInput={() => clear("name")}
          />
          <FieldError id="order-name-error" message={errors.name} />
        </div>

        <div>
          <label className="field-label" htmlFor="order-phone">
            {text.phone} <span className="text-accent-ink">*</span>
          </label>
          <input
            id="order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={24}
            required
            dir="ltr"
            placeholder={text.phoneExample}
            className="field-input"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "order-phone-error" : undefined}
            onInput={() => clear("phone")}
          />
          <FieldError id="order-phone-error" message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="order-service">
            {text.service}
          </label>
          <select id="order-service" name="service" className="field-input" defaultValue="">
            <option value="">{text.choose}</option>
            {choices.map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="order-quantity">
            {text.quantity}
          </label>
          <input
            id="order-quantity"
            name="quantity"
            type="number"
            min={1}
            max={1000000}
            step={1}
            inputMode="numeric"
            dir="ltr"
            placeholder={text.quantityExample}
            className="field-input"
            aria-invalid={errors.quantity ? true : undefined}
            aria-describedby={errors.quantity ? "order-quantity-error" : undefined}
            onInput={() => clear("quantity")}
          />
          <FieldError id="order-quantity-error" message={errors.quantity} />
        </div>

        <div>
          <label className="field-label" htmlFor="order-date">
            {text.neededBy}
          </label>
          <input
            id="order-date"
            ref={dateRef}
            name="neededBy"
            type="date"
            dir="ltr"
            className="field-input"
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={errors.date ? "order-date-hint order-date-error" : "order-date-hint"}
            onInput={() => clear("date")}
          />
          <p id="order-date-hint" className="mt-2 text-small text-muted">
            {text.neededHint}
          </p>
          <FieldError id="order-date-error" message={errors.date} />
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="order-details">
            {text.details}
          </label>
          <textarea
            id="order-details"
            name="details"
            rows={4}
            maxLength={2500}
            placeholder={text.detailsExample}
            className="field-input"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-6 w-full">
        <WhatsAppIcon />
        {text.submit}
      </button>
      <p className="mt-3 flex items-start justify-center gap-2 text-center text-small text-muted">
        <LockIcon size={18} className="mt-0.5 shrink-0" />
        <span>{text.note}</span>
      </p>

      {waUrl ? (
        <div role="status" className="mt-5 border-t border-border pt-4">
          <p>{text.ready}</p>
          <a className="link inline-flex min-h-11 items-center" href={waUrl} target="_blank" rel="noopener noreferrer">
            {text.readyLink}
          </a>
        </div>
      ) : null}

      <noscript>
        <p className="mt-5">
          {text.noscript}{" "}
          <a className="link" href={links.whatsapp()}>
            {text.noscriptLink}
          </a>
        </p>
      </noscript>
    </form>
  );
}


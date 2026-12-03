"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "../primitives";

type Labels = { name: string; email: string; phone: string; order: string; message: string };

/**
 * Contact form (Contact page, section 4).
 *
 * In production this is Shopify's contact form, which sends to
 * info@pickld.co.in. This build has no backend, so on submit the form opens
 * the visitor's email app with a mailto: link to `to`, built from the fields
 * they filled in. Name, email and message are required (doc dev notes), and
 * every field has a visible label. Browser validation runs first; the thank
 * you line is announced in a polite live region after submit.
 */
export function ContactForm({
  to,
  labels,
  button,
  thanks,
  titleId,
}: {
  to: string;
  labels: Labels;
  button: string;
  thanks: string;
  titleId?: string;
}) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: keyof Labels) => String(data.get(k) ?? "").trim();
    const lines = (Object.keys(labels) as (keyof Labels)[])
      .filter((k) => k !== "message" && get(k))
      .map((k) => `${labels[k]}: ${get(k)}`);
    const body = `${get("message")}\n\n${lines.join("\n")}`;
    const subject = `${get("name")}${get("order") ? ` (${get("order")})` : ""}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="pk-form pk-help-form" onSubmit={onSubmit} aria-labelledby={titleId}>
      <div className="pk-form__row">
        <div className="pk-field">
          <label htmlFor={id("name")}>{labels.name}</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required aria-required="true" />
        </div>
        <div className="pk-field">
          <label htmlFor={id("email")}>{labels.email}</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required aria-required="true" />
        </div>
      </div>
      <div className="pk-form__row">
        <div className="pk-field">
          <label htmlFor={id("phone")}>{labels.phone}</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
        <div className="pk-field">
          <label htmlFor={id("order")}>{labels.order}</label>
          <input id={id("order")} name="order" type="text" autoComplete="off" />
        </div>
      </div>
      <div className="pk-field">
        <label htmlFor={id("message")}>{labels.message}</label>
        <textarea id={id("message")} name="message" required aria-required="true" rows={6} />
      </div>
      <div className="pk-help-form__foot">
        <button type="submit" className="pk-btn pk-btn--primary">
          {button}
          <ArrowRight />
        </button>
        <div role="status" aria-live="polite" className="pk-help-form__status">
          <p className="pk-form__note" hidden={!sent}>
            {thanks}
          </p>
        </div>
      </div>
    </form>
  );
}

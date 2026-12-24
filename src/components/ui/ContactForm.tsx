"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";

const serviceOptions = [
  "WordPress Website Development",
  "Website Maintenance & Updates",
  "Local SEO (in training)",
  "Basic Linux & Docker Assistance",
  "Something else",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const inputClass =
  "w-full rounded-2xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-accent focus:outline-none";
const labelClass = "block font-display text-sm font-bold text-ink";
const errorClass = "mt-1.5 text-sm font-medium text-red-700 dark:text-red-400";

/**
 * Dual-mode honest contact form.
 *
 * - If NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is set (publish time), the form
 *   sends via Web3Forms straight to Tariq's inbox and only shows a
 *   success message after an OK response.
 * - If it is not set, the form composes a mailto: link and opens the
 *   visitor's own email app — nothing is sent until they press send there.
 *
 * The access key is read from the environment only; never hardcode it.
 */
const web3FormsAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const emailServiceConnected = Boolean(web3FormsAccessKey);

type FormStatus = "idle" | "sending" | "sent" | "error" | "opened";
export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${profile.email}`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("company") ?? "").trim() !== "") {
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? serviceOptions[0]);
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address, like name@example.com.";
    }
    if (!message) nextErrors.message = "Please write a short message about your website or business.";

    setErrors(nextErrors);
    setStatus("idle");
    if (Object.keys(nextErrors).length > 0) {
      const firstError = nextErrors.name ? "name" : nextErrors.email ? "email" : "message";
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    const subject = `Website enquiry — ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service interested in: ${service}`,
      "",
      message,
    ].join("\n");
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMailtoHref(mailto);

    if (!emailServiceConnected) {
      setStatus("opened");
      window.location.href = mailto;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          name,
          email,
          service,
          message,
          subject,
          from_name: "Tariq Jameel Portfolio",
          botcheck: String(data.get("company") ?? ""),
        }),
      });
      const result: unknown = await response.json().catch(() => null);
      const succeeded =
        response.ok &&
        (typeof result !== "object" ||
          result === null ||
          (result as { success?: unknown }).success !== false);
      if (!succeeded) {
        throw new Error("Web3Forms submission was not accepted.");
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby="contact-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            aria-required="true"
            autoComplete="name"
            placeholder="e.g. Ahmed Khan"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${inputClass} mt-2`}
          />
          {errors.name ? (
            <p id="contact-name-error" role="alert" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            aria-required="true"
            inputMode="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputClass} mt-2`}
          />
          {errors.email ? (
            <p id="contact-email-error" role="alert" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-service" className={labelClass}>
          Service you are interested in
        </label>
        <select id="contact-service" name="service" className={`${inputClass} mt-2`}>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-required="true"
          placeholder="Tell me about your business and the website you have in mind…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} mt-2 resize-y`}
        />
        {errors.message ? (
          <p id="contact-message-error" role="alert" className={errorClass}>
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from real visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company (leave this empty)</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p id="contact-form-note" className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-ink">
        {emailServiceConnected
          ? "Your message goes directly to Tariq's inbox — no email app needed."
          : "This form opens your email app with the message ready to send — nothing is sent until you press send in your email."}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending" ? true : undefined}
        className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-gold px-9 py-4 font-display text-base font-bold text-[#241b08] shadow-glow transition hover:brightness-105 disabled:cursor-wait disabled:opacity-70"
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
        {status === "sending"
          ? "Sending…"
          : emailServiceConnected
            ? "Send Message"
            : "Open Email App to Send"}
      </button>

      {status === "sent" ? (
        <p role="status" className="mt-4 text-sm font-semibold leading-relaxed text-ink">
          Thank you — your message has been sent. I will reply personally.
        </p>
      ) : null}

      {status === "error" ? (
        <p role="alert" className="mt-4 text-sm leading-relaxed text-muted">
          Sorry — your message could not be sent just now. Please email me directly at{" "}
          <a
            href={mailtoHref}
            className="font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            {profile.email}
          </a>{" "}
          and I will reply personally.
        </p>
      ) : null}

      {status === "opened" ? (
        <p role="status" className="mt-4 text-sm leading-relaxed text-muted">
          Your email app should now be open with the message ready — please press send there to
          deliver it. If it did not open,{" "}
          <a
            id="contact-mailto-fallback"
            href={mailtoHref}
            className="font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            tap here to open it
          </a>
          , or email me directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-semibold text-accent underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink"
          >
            {profile.email}
          </a>
          .
        </p>
      ) : (
        <a id="contact-mailto-fallback" href={mailtoHref} className="hidden" aria-hidden="true" tabIndex={-1}>
          Open email app
        </a>
      )}
    </form>
  );
}

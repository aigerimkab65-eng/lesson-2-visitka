"use client";

import { useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { formatPhoneInput, isValidPhone, normalizePhone } from "@/lib/phone";

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    let valid = true;
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setNameError("Введите имя (минимум 2 символа)");
      valid = false;
    } else {
      setNameError("");
    }

    if (!isValidPhone(phone)) {
      setPhoneError("Введите телефон в формате +7 XXX XXX-XX-XX");
      valid = false;
    } else {
      setPhoneError("");
    }

    return valid;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(false);

    if (!validate()) {
      return;
    }

    const normalized = normalizePhone(phone);
    if (!normalized) {
      setPhoneError("Введите телефон в формате +7 XXX XXX-XX-XX");
      return;
    }

    const message = `Имя: ${name.trim()}; Телефон: ${normalized}; Заявка: расчёт / запись`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");

    setName("");
    setPhone("");
    setSuccess(true);
  }

  return (
    <section aria-label="Форма заявки" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-xl tracking-tight text-[var(--foreground)]">
          Получить расчет
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Оставьте имя и телефон — продолжим в WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="lead-name"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Имя
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (nameError) setNameError("");
              if (success) setSuccess(false);
            }}
            placeholder="Как к вам обращаться"
            className="min-h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]/25"
          />
          {nameError ? (
            <p className="text-sm text-[var(--danger)]" role="alert">
              {nameError}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="lead-phone"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Телефон
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onFocus={() => {
              if (!phone) {
                setPhone("+7");
              }
            }}
            onChange={(event) => {
              setPhone(formatPhoneInput(event.target.value));
              if (phoneError) setPhoneError("");
              if (success) setSuccess(false);
            }}
            placeholder="+7 700 000-00-00"
            className="min-h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]/25"
          />
          {phoneError ? (
            <p className="text-sm text-[var(--danger)]" role="alert">
              {phoneError}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          Получить расчет / Записаться
        </button>

        {success ? (
          <p
            className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]"
            role="status"
          >
            Заявка готова — продолжите в WhatsApp
          </p>
        ) : null}
      </form>
    </section>
  );
}

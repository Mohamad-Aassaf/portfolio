"use client";

import { useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import type { Dictionary } from "@/data/dictionary";
import { site } from "@/data/site";
import { validateContact, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "failure" | "unavailable";

const fields = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "message", type: "textarea", autoComplete: "off" },
] as const;

const inputClass =
  "w-full rounded-lg border border-muted/40 bg-panel/60 px-4 py-3 text-text transition-colors hover:border-muted aria-invalid:border-[#fca5a5]";

export function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const text = (name: string) => String(values.get(name) ?? "");
    const data = { name: text("name"), email: text("email"), message: text("message") };

    const found = validateContact(data);
    setErrors(found);
    setStatus("idle");

    const firstInvalid = fields.find((field) => found[field.name]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: text("website") }),
      });
      if (response.ok) {
        setStatus("success");
        form.current?.reset();
      } else {
        setStatus(response.status === 503 ? "unavailable" : "failure");
      }
    } catch {
      setStatus("failure");
    }
  }

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="space-y-6">
      {fields.map(({ name, type, autoComplete }) => {
        const error = errors[name];
        const props = {
          id: name,
          name,
          autoComplete,
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${name}-error` : undefined,
          className: inputClass,
        };
        return (
          <div key={name}>
            <label htmlFor={name} className="mb-2 block text-sm">{t[name]}</label>
            {type === "textarea" ? <textarea {...props} rows={6} /> : <input {...props} type={type} />}
            {error && (
              <p id={`${name}-error`} className="mt-2 text-sm text-[#fca5a5]">{t.errors[error]}</p>
            )}
          </div>
        );
      })}

      {/* Campo escondido: pessoas não veem, robôs de spam preenchem. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button type="submit" disabled={status === "sending"} className={buttonClass()}>
        {status === "sending" ? t.sending : t.send}
      </button>

      <div aria-live="polite">
        {status === "success" && <p className="text-[#86efac]">{t.success}</p>}
        {(status === "failure" || status === "unavailable") && (
          <p className="text-[#fca5a5]">
            {t[status]} <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

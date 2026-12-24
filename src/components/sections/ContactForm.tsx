"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/config/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
};

const initialState: FormState = { name: "", email: "", company: "", projectType: "", message: "" };

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RE.test(values.email)) next.email = "Please enter a valid email address.";
    if (!values.message.trim()) next.message = "Please add a short message.";
    return next;
  }

  function handleMailto(values: FormState) {
    const subject = encodeURIComponent("New contact form submission from " + values.name);
    const body = encodeURIComponent(
      "Name: " + values.name + "\n" +
      "Email: " + values.email + "\n" +
      (values.company ? "Company: " + values.company + "\n" : "") +
      "Project type: " + values.projectType + "\n\n" +
      "Message: " + values.message
    );
    const mailto = `mailto:hello@veyca.dev?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Check if formEndpoint is a mailto link
    if (contact.formEndpoint && contact.formEndpoint.startsWith("mailto:")) {
      handleMailto(form);
      return;
    }

    // Ensure a form endpoint is configured. We now send via the local API route
    if (!contact.enabled || !contact.formEndpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  function field<K extends keyof FormState>(key: K) {
    return {
      value: form[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value })),
    };
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand/40 bg-surface p-8 text-center">
        <p className="font-display text-lg text-ink">Message sent.</p>
        <p className="mt-2 text-sm text-muted">Thanks for reaching out — I'll get back to you soon.</p>
      </div>
    );
  }

  const inputClasses =
    "w-full rounded-lg border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus-visible:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Name
          </label>
          <input id="name" type="text" autoComplete="name" className={inputClasses} {...field("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-brand-glow">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Email
          </label>
          <input id="email" type="email" autoComplete="email" className={inputClasses} {...field("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-brand-glow">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Company <span className="normal-case text-muted/60">(optional)</span>
          </label>
          <input id="company" type="text" autoComplete="organization" className={inputClasses} {...field("company")} />
        </div>
        <div>
          <label htmlFor="projectType" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
            Project type <span className="normal-case text-muted/60">(optional)</span>
          </label>
          <input id="projectType" type="text" placeholder="Website, web app, automation…" className={inputClasses} {...field("projectType")} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Message
        </label>
        <textarea id="message" rows={5} className={inputClasses} {...field("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-brand-glow">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="text-sm text-brand-glow">Something went wrong sending that — please try again or email directly.</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-brand-light disabled:opacity-50"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
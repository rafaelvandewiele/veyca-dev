"use client";

import { useState, type FormEvent } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string; // honeypot
};

const initial: FormData = { name: "", email: "", company: "", message: "", website: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  function set<K extends keyof FormData>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (form.name.trim().length < 2) { setError("Please add your name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError("Please enter a valid email address."); return; }
    if (form.message.trim().length < 10) { setError("Please add a short message (at least 10 characters)."); return; }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          message: form.message,
          website: form.website,
        }),
      });

      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || data?.error) {
        throw new Error(data?.error || "Could not send your message.");
      }

      setStatus("success");
      setForm(initial);
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Something went wrong. Please email hello@veyca.dev directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand/40 bg-base/40 p-8 text-center">
        <p className="font-display text-xl text-ink">Message sent.</p>
        <p className="mt-2 text-sm text-muted">Thanks for reaching out — I’ll get back to you by email soon.</p>
        <button
          type="button"
          onClick={() => { setStatus("idle"); setError(""); }}
          className="mt-6 text-sm text-brand-glow underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-brand focus-visible:outline-none";
  const label = "mb-2 block font-mono text-xs uppercase tracking-widest text-muted";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      {/* Honeypot */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required className={input} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={input} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={label}>Company <span className="normal-case text-muted/60">(optional)</span></label>
        <input id="company" name="company" type="text" autoComplete="organization" className={input} value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Your business name" />
      </div>

      <div>
        <label htmlFor="message" className={label}>Message</label>
        <textarea id="message" name="message" rows={6} required className={input} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell me a bit about your project..." />
      </div>

      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-brand-light disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      <p className="text-xs text-muted">
        Prefer email? Write directly to <a href="mailto:hello@veyca.dev" className="text-brand-glow underline underline-offset-4">hello@veyca.dev</a>.
      </p>
    </form>
  );
}

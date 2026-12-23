"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { PROFILE, SERVICE_FORM_OPTIONS } from "@/data/portfolio";

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [service, setService] = useState(SERVICE_FORM_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [companyHp, setCompanyHp] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      errs.email = "Please enter a valid email address.";
    if (subject.trim().length < 2) errs.subject = "Please add a short subject.";
    if (message.trim().length < 10)
      errs.message = "Please share at least a brief sentence (10+ characters).";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          service,
          message: message.trim(),
          website: companyHp,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            `Could not send right now. Please email ${PROFILE.email} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Signal received. Thank you — Dheeraj will respond soon."
      );
      setName("");
      setEmail("");
      setSubject("");
      setService(SERVICE_FORM_OPTIONS[0]);
      setMessage("");
      setFieldErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. You can email ${PROFILE.email} directly.`
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD4E4]/26 bg-[#040712]/75 px-4 py-3 text-sm text-[#F4F6FF] placeholder:text-[#9AA8BF] transition focus:border-[#63D9E8]/70 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`cosmic-panel rounded-2xl ${compact ? "p-6" : "p-6 sm:p-8"}`}
      aria-label="Send a message to Dheeraj Kumar"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave empty</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={companyHp}
          onChange={(e) => setCompanyHp(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase"
          >
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-[#E5B96D]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase"
          >
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#E5B96D]">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="New website, Shopify store, or idea"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.subject && (
            <p className="mt-1 text-xs text-[#E5B96D]">{fieldErrors.subject}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase"
          >
            Focus Area
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            {SERVICE_FORM_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#070B16] text-[#F4F6FF]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-scientific text-[11px] tracking-[0.2em] text-[#B8C2D4] uppercase"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={compact ? 4 : 5}
          required
          placeholder="Tell me about what you're building, your timeline, or any reference links..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-[#E5B96D]">{fieldErrors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="cosmic-btn-primary disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              Transmitting <Loader2 className="h-3.5 w-3.5 animate-spin" />
            </>
          ) : (
            <>
              Transmit Message <Send className="h-3.5 w-3.5" />
            </>
          )}
        </button>

        <a
          href={`mailto:${PROFILE.email}`}
          className="font-scientific text-[11px] tracking-[0.14em] text-[#9AA8BF] transition hover:text-[#63D9E8]"
        >
          Or email {PROFILE.email}
        </a>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#63D9E8]/35 bg-[#63D9E8]/10 p-4 text-sm text-[#F4F6FF]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#63D9E8]" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#E5B96D]/40 bg-[#E5B96D]/10 p-4 text-sm text-[#F4F6FF]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B96D]" />
          <p>{feedback}</p>
        </div>
      )}
    </form>
  );
}

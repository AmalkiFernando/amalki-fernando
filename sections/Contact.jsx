"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";
import { FIELD_LIMITS, validateContact } from "@/lib/validation";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phoneHref}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: site.location,
    href: null,
  },
];

export default function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [formError, setFormError] = useState("");

  // Honeypot + timing checks: bots fill hidden fields and submit instantly.
  const honeypotRef = useRef(null);
  const mountedAtRef = useRef(Date.now());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));

    // Clear a field's error as soon as the visitor starts correcting it.
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const validationErrors = validateContact(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFormError("Please fix the highlighted fields and try again.");
      // Move focus to the first invalid field for keyboard and screen-reader users.
      const firstInvalid = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypotRef.current?.value ?? "",
          elapsedMs: Date.now() - mountedAtRef.current,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        if (result.errors) setErrors(result.errors);
        setStatus("error");
        setFormError(
          result.error || "Something went wrong. Please try again in a moment.",
        );
        return;
      }

      setStatus("success");
      setValues(EMPTY_FORM);
      mountedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFormError(
        "Couldn't reach the server. Please check your connection or email me directly.",
      );
    }
  };

  const isSubmitting = status === "submitting";

  const messageLength = values.message.trim().length;
  const messageHint =
    messageLength < FIELD_LIMITS.message.min
      ? `${messageLength}/${FIELD_LIMITS.message.min} characters minimum`
      : `${messageLength} characters`;

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-accent-500/8 blur-[120px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          lead="I'm open to internships, graduate roles and collaboration on interesting projects. Drop me a message and I'll get back to you."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Contact details */}
          <div className="flex flex-col gap-5">
            <Reveal>
              <ul className="flex flex-col gap-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const content = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-accent-400/15 to-azure-400/10">
                        <channel.icon
                          className="h-5 w-5 text-accent-300"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-wider text-mist-600">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium text-mist-100">
                          {channel.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="hover-ring glass-card flex items-center gap-4 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-0.5"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="glass-card flex items-center gap-4 rounded-2xl p-4">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-card rounded-2xl p-6">
                <p className="mono-label">Find me online</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Amalki Fernando on GitHub (opens in a new tab)"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-mist-200 transition-colors hover:border-accent-400/50 hover:text-accent-200"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Amalki Fernando on LinkedIn (opens in a new tab)"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-mist-200 transition-colors hover:border-azure-400/50 hover:text-azure-200"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                </div>
                <p className="mt-5 flex items-center gap-2 text-sm text-mist-500">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
                  </span>
                  Currently open to internship opportunities
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.12}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card relative rounded-3xl p-6 sm:p-8"
            >
              {/* Honeypot — hidden from people, tempting to bots. */}
              <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  ref={honeypotRef}
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="contact-name"
                  name="name"
                  label="Name"
                  placeholder="Your full name"
                  required
                  autoComplete="name"
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <Field
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  value={values.email}
                  error={errors.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <div className="mt-5">
                <Field
                  id="contact-subject"
                  name="subject"
                  label="Subject"
                  placeholder="What's this about?"
                  required
                  value={values.subject}
                  error={errors.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <div className="mt-5">
                <Field
                  id="contact-message"
                  name="message"
                  label="Message"
                  placeholder="Tell me a little about the role, project or idea…"
                  required
                  multiline
                  value={values.message}
                  error={errors.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  hint={messageHint}
                />
              </div>

              {/* Status messages */}
              <div aria-live="polite" className="mt-5 empty:mt-0">
                {status === "success" ? (
                  <p className="flex items-start gap-3 rounded-xl border border-accent-400/30 bg-accent-400/10 px-4 py-3.5 text-sm text-accent-200">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold">Message sent.</strong> Thank
                      you for reaching out — I&apos;ll reply to you by email as soon as
                      I can.
                    </span>
                  </p>
                ) : null}

                {status === "error" && formError ? (
                  <p className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3.5 text-sm text-red-200">
                    <AlertCircle
                      className="mt-0.5 h-4.5 w-4.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{formError}</span>
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-400 to-azure-400 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_14px_40px_-16px] shadow-accent-400/70 transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>

              <p className="mt-4 text-xs text-mist-600">
                Your message goes straight to my inbox. I never share your details.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Single labelled input/textarea with inline error messaging. */
function Field({
  id,
  name,
  label,
  type = "text",
  placeholder,
  required = false,
  multiline = false,
  autoComplete,
  value,
  error,
  hint,
  onChange,
  disabled,
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const sharedProps = {
    id,
    name,
    value,
    onChange,
    placeholder,
    required,
    disabled,
    autoComplete,
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": describedBy,
    className: `w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-mist-100 placeholder:text-mist-600 transition-colors duration-200 disabled:opacity-60 ${
      error
        ? "border-red-400/60 focus:border-red-400"
        : "border-white/12 hover:border-white/20 focus:border-accent-400/70"
    }`,
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-mist-200"
      >
        {label}
        {required ? (
          <span className="ml-1 text-accent-400" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-mist-600">(optional)</span>
        )}
      </label>

      {multiline ? (
        <textarea {...sharedProps} rows={6} className={`${sharedProps.className} resize-y`} />
      ) : (
        <input {...sharedProps} type={type} />
      )}

      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-mist-600">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

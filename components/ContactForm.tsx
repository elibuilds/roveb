'use client'

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowIcon } from "./ui/Button";
import { contactEmail } from "../lib/navigation";

const requestTypes = [
  "Design Consultation",
  "Custom Home Design",
  "Interior Renovation",
  "Construction Management",
];

const fieldClass =
  "mt-2 block w-full border border-white/20 bg-surface px-4 py-3.5 text-base text-white transition-colors placeholder:text-white/50 hover:border-white/35 focus:border-green focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = "dbaf6e59-49d2-4665-954a-55b97483c2f1";

    const honeypot = formData.get("_honey");

    if (typeof honeypot === "string" && honeypot.length > 0) {
      form.reset();
      setStatus("success");
      return;
    }

    formData.delete("_honey");
    formData.append("access_key", accessKey);
    formData.append("subject", "New ROVEB contact form inquiry");
    formData.append("from_name", "ROVEB Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Unable to send form");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error("Unable to send form");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 [color-scheme:dark] sm:grid-cols-2">
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Field label="Full name">
        <input name="name" type="text" required autoComplete="name" className={fieldClass} />
      </Field>
      <Field label="Email address">
        <input name="email" type="email" required autoComplete="email" className={fieldClass} />
      </Field>
      <Field label="Phone number" optional>
        <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
      </Field>
      <Field label="Project location" optional>
        <input name="location" type="text" className={fieldClass} />
      </Field>
      <Field label="What do you need help with?" wide>
        <span className="relative block">
          <select name="request_type" required defaultValue="" className={`${fieldClass} cursor-pointer appearance-none pr-12`}>
            <option value="" disabled>
              Choose a service
            </option>
            {requestTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/65"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </span>
      </Field>
      <Field label="Timeline or start date" optional>
        <input name="timeline" type="text" className={fieldClass} />
      </Field>
      <Field label="Budget range" optional>
        <input name="budget" type="text" className={fieldClass} />
      </Field>
      <Field label="About the project" wide>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="Your goals and any important requirements"
          className={fieldClass}
        />
      </Field>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group/button inline-flex items-center gap-3 rounded-full bg-green py-2 pl-6 pr-2 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-green">
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
          </span>
        </button>

        <div role="status" className="mt-6 text-base leading-relaxed">
          {status === "success" ? (
            <p className="text-green">Your message has been sent. We will be in touch soon.</p>
          ) : null}
          {status === "error" ? (
            <p className="text-red-300">
              We could not send the message right now. Please try again or email{" "}
              <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
                {contactEmail}
              </a>{" "}
              directly.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  optional = false,
  wide = false,
  children,
}: {
  label: string;
  optional?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label className={`block text-sm font-medium ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {optional ? <span className="ml-2 font-normal text-white/60">Optional</span> : null}
      {children}
    </label>
  );
}

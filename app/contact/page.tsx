'use client'

import { FormEvent, useState } from "react";
import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";
import WordReveal from "../../components/WordReveal";

const contactHighlights = [
  {
    label: "Consultation-first",
    copy: "Every inquiry starts with a conversation about scope, goals, timeline, and constraints before we recommend next steps.",
  },
  {
    label: "Quote-ready briefs",
    copy: "Share your project details once and we can respond with a clearer direction on design services, deliverables, and pricing.",
  },
  {
    label: "Multi-Disciplinary Support",
    copy: "Design | Interior | Visualization and Coordination",
  },
];

const requestTypes = [
  "Design Consultation",
  "Custom Home Design",
  "Interior Renovation",
  "Construction Management",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = "dbaf6e59-49d2-4665-954a-55b97483c2f1";

    if (!accessKey) {
      console.log("Missing access key")
      setStatus("error");
      return;
    }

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
    <div className="bg-black text-white">

      <section className="px-6 py-14 md:px-16 md:py-20">
        <div className="mx-auto flex flex-col-reverse gap-5 md:flex-row max-w-8xl">
          <div className="mx-auto md:max-w-xl md:space-y-20 text-center">
            <ScrollReveal className="border border-white/10 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
                Why Clients Reach Out
              </p>
              <div className="mt-5 grid gap-5">
                {contactHighlights.map((item, index) => (
                  <ScrollReveal key={item.label} delay={index * 0.08}>
                  <div className="border border-white/10 bg-white/[0.02] p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-(--primary-blue)">
                      {item.label}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/68">{item.copy}</p>
                  </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="border border-white/10 p-6 md:p-8" delay={0.24}>
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
                Prefer Email?
              </p>
              <p className="mt-4 text-sm leading-7 text-white/66">
                If you already have a written brief, drawings, or references prepared, you can also reach out directly and we will guide you from there.
              </p>
              <Link
                href="mailto:support@rovebs.com"
                className="mt-6 inline-flex border border-(--primary-green) px-5 py-3 text-sm  tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
              >
                support@rovebs.com
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal className="border border-white/10 bg-white/[0.03] p-6 md:p-8 lg:p-10 md:min-w-4xl">
            <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-6 text-center">
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                Inquiry Form
              </p>
              <h2 className="text-3xl uppercase md:text-4xl ">
                <WordReveal text="Tell us about the project." />
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-white/66">
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <input
                name="name"
                type="text"
                placeholder="Full name"
                required
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />
              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Phone number"
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />
              <input
                name="location"
                type="text"
                placeholder="Project location"
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />

              <select
                name="request_type"
                required
                defaultValue=""
                className="border border-white/15 bg-black/55 px-4 py-4 text-white focus:border-(--primary-green) focus:outline-none md:col-span-2"
              >
                <option value="" disabled className="bg-black text-white">
                  What do you need help with?
                </option>
                {requestTypes.map((type) => (
                  <option key={type} value={type} className="bg-black text-white">
                    {type}
                  </option>
                ))}
              </select>

              <input
                name="timeline"
                type="text"
                placeholder="Target timeline or start date"
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />
              <input
                name="budget"
                type="text"
                placeholder="Budget range or scope expectation"
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-green) focus:outline-none"
              />

              <textarea
                name="message"
                rows={7}
                placeholder="Describe the project, your goals, and any important requirements."
                required
                className="border border-white/15 bg-black/55 px-4 py-4 text-white placeholder:text-white/38 focus:border-(--primary-blue) focus:outline-none md:col-span-2"
              />

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center border border-(--primary-blue) px-6 py-5 text-sm font-semibold uppercase tracking-[0.28em] text-(--primary-blue) transition hover:bg-(--primary-blue) hover:text-black disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
            
            {status === "success" ? (
              <p className="mt-4 border border-(--primary-green)/40 bg-(--primary-green)/10 px-4 py-3 text-sm text-(--primary-green)">
                Your message has been sent. We will be in touch soon.
              </p>
            ) : null}

            {status === "error" ? (
              <p className="mt-4 border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                We could not send the message right now. Please try again or email support@rovebs.com directly.
              </p>
            ) : null}
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}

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
    label: "Multi-disciplinary support",
    copy: "Architecture, interiors, visualization, and project coordination can be shaped into one coherent process.",
  },
];

const requestTypes = [
  "Initial consultation",
  "Project quote",
  "Architecture design",
  "Interior design",
  "3D visualization",
  "Construction coordination",
];

const processSteps = [
  "Submit your project brief with as much detail as you have today.",
  "We review the scope and reach out to schedule a consultation.",
  "After the call, we recommend the right service path and next steps.",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("_subject", "New ROVEB contact form inquiry");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/ajax/hello@roveb.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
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
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:px-16 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(142,255,113,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(67,161,255,0.18),transparent_30%)]" />

        <ScrollReveal className="relative mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.4em] text-(--primary-blue)">
            Contact ROVEB
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-end">
            <div>
              <h1 className="max-w-5xl text-3xl font-bold uppercase leading-none md:text-5xl lg:text-6xl">
                <WordReveal text="Tell us what you are building and we will help shape the right next step." />
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/72 md:text-base">
              Use the form for consultations, quotes, architecture, interiors, visualization, or construction support.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="px-6 py-14 md:px-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)]">
          <div className="space-y-10">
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

            <ScrollReveal className="border border-white/10 p-6 md:p-8" delay={0.08}>
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
                What To Include
              </p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-white/68">
                <li>Project type and location</li>
                <li>What stage you are currently in</li>
                <li>Your ideal timeline or target start date</li>
                <li>Any budget expectations or scope range</li>
              </ul>
            </ScrollReveal>

            <ScrollReveal className="border border-white/10 p-6 md:p-8" delay={0.16}>
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                What Happens Next
              </p>
              <div className="mt-5 grid gap-5">
                {processSteps.map((step, index) => (
                  <div key={step} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="text-xs uppercase tracking-[0.28em] text-(--primary-green)">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-7 text-white/68">{step}</p>
                  </div>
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
                href="mailto:hello@roveb.com"
                className="mt-6 inline-flex border border-(--primary-green) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
              >
                hello@roveb.com
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal className="border border-white/10 bg-white/[0.03] p-6 md:p-8 lg:p-10">
            <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-6">
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                Inquiry Form
              </p>
              <h2 className="text-3xl uppercase md:text-4xl">
                <WordReveal text="Tell us about the project." />
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-white/66">
                This form uses FormSubmit, a free email forwarding service, so inquiries can go straight to the studio inbox without needing custom backend work.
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
                <option value="" disabled>
                  What do you need help with?
                </option>
                {requestTypes.map((type) => (
                  <option key={type} value={type}>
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

            <p className="mt-5 text-xs leading-6 text-white/48">
              The first submission to this inbox may require a one-time activation confirmation from FormSubmit before messages begin forwarding automatically.
            </p>

            {status === "success" ? (
              <p className="mt-4 border border-(--primary-green)/40 bg-(--primary-green)/10 px-4 py-3 text-sm text-(--primary-green)">
                Your message has been sent. We will be in touch soon.
              </p>
            ) : null}

            {status === "error" ? (
              <p className="mt-4 border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                We could not send the message right now. Please try again or email hello@roveb.com directly.
              </p>
            ) : null}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

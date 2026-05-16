'use client'

import { useEffect, useState } from "react";

type ProcessStep = {
  id: string;
  step: string;
  title: string;
  summary: string;
  bullets: string[];
};

type ProcessTimelineProps = {
  steps: ProcessStep[];
};

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const [activeId, setActiveId] = useState(steps[0]?.id ?? "");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-process-step]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target instanceof HTMLElement) {
          setActiveId(visible.target.dataset.processStep ?? "");
        }
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0.2, 0.45, 0.65],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
            Procedure Of Work
          </p>
          <h2 className="mt-4 text-3xl font-semibold uppercase md:text-5xl">
            A clear path from first conversation to completed construction.
          </h2>
          <p className="mt-5 text-sm leading-7 text-white/68 md:text-base">
            The active stage enlarges as its details come into view so the process stays easy to scan on both desktop and mobile.
          </p>
        </div>

        <div className="sticky top-[4.5rem] z-20 mt-10 border-y border-white/10 bg-black/90 py-4 backdrop-blur-md">
          <div className="overflow-x-auto">
            <div className="flex min-w-max gap-3 pr-6">
              {steps.map((step) => {
                const isActive = step.id === activeId;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() =>
                      document
                        .querySelector<HTMLElement>(`[data-process-step="${step.id}"]`)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className={`flex origin-center items-center gap-3 border px-4 py-3 text-left transition duration-300 ${
                      isActive
                        ? "scale-110 border-(--primary-green) bg-(--primary-green)/10 text-white shadow-[0_0_0_1px_rgba(142,255,113,0.14)]"
                        : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs uppercase tracking-[0.2em] ${
                        isActive
                          ? "border-(--primary-green) text-(--primary-green)"
                          : "border-white/15 text-white/45"
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="text-sm uppercase tracking-[0.2em] md:text-base">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6">
          {steps.map((step) => {
            const isActive = step.id === activeId;

            return (
              <article
                key={step.id}
                data-process-step={step.id}
                className={`min-h-[58vh] border p-6 transition duration-300 md:p-8 ${
                  isActive
                    ? "border-(--primary-green) bg-white/[0.05] shadow-[0_0_0_1px_rgba(142,255,113,0.08)]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="max-w-4xl">
                  <p
                    className={`text-xs uppercase tracking-[0.3em] ${
                      isActive ? "text-(--primary-green)" : "text-white/42"
                    }`}
                  >
                    Stage {step.step}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-white/72 md:text-base">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {step.bullets.map((bullet, index) => (
                    <div
                      key={`${step.id}-${index}`}
                      className="border border-white/10 bg-black/30 p-4"
                    >
                      <p className="text-sm leading-7 text-white/70">{bullet}</p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

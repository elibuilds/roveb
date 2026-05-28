'use client'

import { useEffect, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import WordReveal from "./WordReveal";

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
            <WordReveal text="A clear path from first conversation to completed construction." />
          </h2>
          <p className="mt-5 text-sm leading-7 text-white/68 md:text-base">
            Browse the stages from the side, then read the full detail of each
            step as the process unfolds.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(260px,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
          <aside className="hidden md:flex lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-2 border-l border-white/10 pl-4 md:pl-6">
              {steps.map((step) => {
                const isActive = step.id === activeId;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() =>
                      document
                        .querySelector<HTMLElement>(`[data-process-step="${step.id}"]`)
                        ?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" })
                    }
                    className={`text-left uppercase leading-none transition duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-white/22 hover:text-white/52"
                    }`}
                  >
                    <span
                      className={`block text-[0.68rem] tracking-[0.34em] transition ${
                        isActive ? "text-(--primary-green)" : "text-white/28"
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="mt-2 block text-3xl font-semibold md:text-4xl xl:text-5xl">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="space-y-6">
            {steps.map((step) => {
              const isActive = step.id === activeId;

              return (
                <ScrollReveal
                  key={step.id}
                  delay={0.04}
                >
                  <article
                    data-process-step={step.id}
                    className={`rounded-[2rem] border p-7 transition duration-300 md:p-10 ${
                      isActive
                        ? "border-white/20 bg-white text-black shadow-[0_28px_80px_rgba(0,0,0,0.28)]"
                        : "border-white/10 bg-white/[0.03] text-white"
                    }`}
                  >
                    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(220px,0.85fr)] lg:items-start">
                      <div>
                        <p
                          className={`text-xs uppercase tracking-[0.34em] ${
                            isActive ? "text-black/45" : "text-(--primary-green)"
                          }`}
                        >
                          Stage {step.step}
                        </p>
                        <h3 className="mt-4 text-3xl font-semibold uppercase md:text-5xl">
                          <WordReveal text={step.title} />
                        </h3>
                        <p
                          className={`mt-5 text-sm leading-7 md:text-base ${
                            isActive ? "text-black/68" : "text-white/72"
                          }`}
                        >
                          {step.summary}
                        </p>
                      </div>

                      <div
                        className={`rounded-[1.75rem] border p-6 ${
                          isActive
                            ? "border-black/10 bg-black/[0.04]"
                            : "border-white/10 bg-black/30"
                        }`}
                      >
                        <p
                          className={`text-xs uppercase tracking-[0.32em] ${
                            isActive ? "text-black/40" : "text-white/42"
                          }`}
                        >
                          What Happens Here
                        </p>
                        <div className="mt-5 space-y-4">
                          {step.bullets.map((bullet, index) => (
                            <div
                              key={`${step.id}-${index}`}
                              className={`border-t pt-4 ${
                                isActive ? "border-black/10" : "border-white/10"
                              }`}
                            >
                              <p
                                className={`text-sm leading-7 ${
                                  isActive ? "text-black/68" : "text-white/68"
                                }`}
                              >
                                {bullet}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

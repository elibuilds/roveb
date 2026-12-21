'use client'

import { useEffect, useRef, useState } from "react";

export type ProcessStep = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
};

/**
 * The process steps, with the current one tracked as you scroll: a sticky list
 * beside the steps on large screens, a progress bar along the bottom on small ones.
 */
export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);

    // A step is current while it crosses a thin band just above mid-screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveIndex(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Process steps" className="relative px-6 md:px-16">
      <div className="mx-auto grid max-w-8xl border-t border-white/10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
        <nav aria-label="Process steps" className="hidden py-16 lg:block">
          <ol className="sticky top-32 space-y-1">
            {steps.map((step, index) => {
              const active = index === activeIndex;
              return (
                <li key={step.id}>
                  <a
                    href={`#${step.id}`}
                    aria-current={active ? "step" : undefined}
                    className={`flex items-baseline gap-5 py-2 text-xl tracking-tight transition-colors duration-300 ${
                      active ? "text-green" : "text-white/55 hover:text-white"
                    }`}
                  >
                    <span className="w-6 font-mono text-xs tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step.title}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <ol ref={listRef}>
          {steps.map((step, index) => (
            <li
              key={step.id}
              id={step.id}
              className="scroll-mt-16 border-b border-white/10 py-14 last:border-b-0 md:py-20"
            >
              <p className="font-mono text-sm tabular-nums text-green" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 text-display font-medium">{step.title}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl md:leading-relaxed">
                {step.summary}
              </p>
              <ul className="mt-8 max-w-2xl space-y-4">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-4 text-base leading-relaxed text-white/65">
                    <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-green" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div
        aria-hidden="true"
        className="sticky bottom-0 -mx-6 border-t border-white/10 bg-ink/90 px-6 py-4 backdrop-blur-md md:-mx-16 md:px-16 lg:hidden"
      >
        <span
          className="absolute inset-x-0 -top-px h-px origin-left bg-green transition-transform duration-500"
          style={{ transform: `scaleX(${(activeIndex + 1) / steps.length})` }}
        />
        <p className="flex items-baseline justify-between gap-4 text-sm">
          <span className="font-medium">{steps[activeIndex]?.title}</span>
          <span className="font-mono text-xs tabular-nums text-white/65">
            {activeIndex + 1} / {steps.length}
          </span>
        </p>
      </div>
    </section>
  );
}

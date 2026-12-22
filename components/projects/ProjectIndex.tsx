'use client'

import { useState } from "react";
import ScrollReveal from "../ScrollReveal";
import ProjectCard from "./ProjectCard";
import { projects, projectTypes, type ProjectType } from "../../lib/projects";

type Filter = ProjectType | "all";

const tabs: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  ...projectTypes.map((type) => ({
    ...type,
    count: projects.filter((project) => project.types.includes(type.id)).length,
  })),
];

/**
 * Cards run in pairs of a wide and a narrow one, swapping sides each row. A card
 * left alone on the last row takes the full width.
 */
/** The card's grid span, and its share of the screen width on desktop (for `sizes`). */
function cardSpan(index: number, total: number) {
  if (index === total - 1 && total % 2 === 1) return { className: "md:col-span-12", vw: 100 };
  const wide = index % 4 === 0 || index % 4 === 3;
  return wide ? { className: "md:col-span-7", vw: 60 } : { className: "md:col-span-5", vw: 42 };
}

export default function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.types.includes(filter));

  return (
    <>
      <div className="border-y border-white/10 px-6 md:px-16">
        <div
          role="group"
          aria-label="Filter projects by type"
          className="mx-auto flex max-w-8xl justify-between gap-x-3 overflow-x-auto [scrollbar-width:none] md:justify-start md:gap-x-8"
        >
          {tabs.map((tab) => {
            const active = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`relative shrink-0 py-5 text-sm -outline-offset-2 font-medium transition-colors ${
                  active ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {tab.label}
                <span className="ml-1 align-super font-mono text-[0.625rem] tabular-nums">
                  {String(tab.count).padStart(2, "0")}
                </span>
                {active ? <span className="absolute inset-x-0 bottom-0 h-px bg-green" /> : null}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      <div className="px-6 py-12 md:px-16 md:pb-32 md:pt-16">
        <ul className="mx-auto grid max-w-8xl gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-20">
          {visible.map((project, index) => {
            const span = cardSpan(index, visible.length);
            return (
              <li key={project.slug} className={span.className}>
                <ScrollReveal amount={0.1}>
                  <ProjectCard
                    project={project}
                    frameClassName="aspect-3/2 md:aspect-auto md:h-[clamp(18rem,34vw,32rem)]"
                    sizes={`(min-width: 768px) ${span.vw}vw, 100vw`}
                  />
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

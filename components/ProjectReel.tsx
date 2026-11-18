'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { projects } from "../lib/projects";

export const showcaseProjects = projects.slice(0, 4).map((project) => ({
  slug: project.slug,
  title: project.title,
  category: project.category,
  image: project.heroImage,
}));

export default function ProjectReel() {
  const [activeProject, setActiveProject] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance, but hold still while the visitor is hovering or focused on a card.
  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % showcaseProjects.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const getProjectPosition = (index: number) => {
    const totalProjects = showcaseProjects.length;
    const offset = (index - activeProject + totalProjects) % totalProjects;

    if (offset === 0) {
      return {
        x: "0%",
        scale: 1,
        opacity: 1,
        width: "min(100%, 44rem)",
        height: "85%",
        zIndex: 20,
      };
    }

    if (offset === 1) {
      return {
        x: "130%",
        scale: 0.82,
        opacity: 0.78,
        width: "min(46%, 18rem)",
        height: "64%",
        zIndex: 10,
      };
    }

    if (offset === totalProjects - 1) {
      return {
        x: "-130%",
        scale: 0.82,
        opacity: 0.78,
        width: "min(46%, 18rem)",
        height: "64%",
        zIndex: 10,
      };
    }

    return {
      x: "0%",
      scale: 0.6,
      opacity: 0,
      width: "min(46%, 18rem)",
      height: "56%",
      zIndex: 0,
    };
  };

  return (
    <div
      className="relative mt-12 h-[320px] overflow-hidden md:mt-12 md:h-[460px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {showcaseProjects.map((project, index) => {
        const position = getProjectPosition(index);
        const isActive = index === activeProject;

        return (
          <motion.div
            key={project.slug}
            className="absolute left-1/2 top-1/2"
            initial={false}
            animate={position}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{
              translateX: "-50%",
              translateY: "-50%",
              pointerEvents: position.opacity === 0 ? "none" : "auto",
            }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group relative block h-full w-full overflow-hidden border border-white/15 bg-zinc-900 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
              aria-label={`View ${project.title}`}
              onMouseEnter={() => setActiveProject(index)}
              onFocus={() => setActiveProject(index)}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 700px"
              />
              <div
                className={`absolute inset-0 ${
                  isActive
                    ? "bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                    : "bg-black/40"
                }`}
              />
              <div className="absolute bottom-0 left-0 p-4 text-left md:p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-white/70">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold md:text-3xl">
                  {project.title}
                </h3>
                {isActive ? (
                  <p className="mt-3 text-xs uppercase tracking-[0.24em] text-(--primary-green)">
                    View project
                  </p>
                ) : null}
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

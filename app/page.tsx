'use client'

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Carousel from "../components/Carousel";
import ProjectReel from "../components/ProjectReel";
import ScrollReveal from "../components/ScrollReveal";
import WordReveal from "../components/WordReveal";
import { partners } from "../lib/partners";

const expertiseAreas = [
  {
    id: "01",
    title: "Conceptual Design",
    label: "Vision",
    description:
      "We shape the project's first strong idea, aligning spatial intent, function, and identity before design development begins.",
    accent: "from-(--primary-green)/35 via-white/12 to-transparent",
  },
  {
    id: "02",
    title: "Drafting",
    label: "Precision",
    description:
      "Clear technical drawings translate design thinking into buildable direction, helping consultants and contractors move with confidence.",
    accent: "from-(--primary-blue)/35 via-white/12 to-transparent",
  },
  {
    id: "03",
    title: "Interior Design",
    label: "Experience",
    description:
      "Material, lighting, and spatial decisions are curated together so interiors feel intentional, memorable, and deeply human.",
    accent: "from-white/20 via-(--primary-green)/10 to-transparent",
  },
  {
    id: "04",
    title: "3D Visualization",
    label: "Clarity",
    description:
      "High-quality visualizations let you test atmosphere, scale, and design decisions early, long before construction starts.",
    accent: "from-(--primary-blue)/25 via-white/10 to-transparent",
  },
];

export default function Home() {
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden px-6 py-12 text-(--white) md:px-16 md:py-20">
        <Carousel />
        <div className="absolute z-50 inset-0 bg-black/45 md:bg-black/60" />

        <div className="relative z-60 mx-auto flex w-full max-w-7xl flex-col gap-8 items-center">
          <ScrollReveal className="items-center" y={36}>
            <h1 className="mt-5 text-2xl font-bold tracking-tight md:text-7xl text-shadow-xs text-shadow-black">
              <WordReveal
                text="Think Different."
                className="text-(--primary-green)"
              />{" "}
              <WordReveal
                text="Think Creative."
                className="text-(--primary-blue)"
                delay={0.2}
              />
            </h1>
          </ScrollReveal>

          <ScrollReveal className="flex gap-4 sm:flex-row" delay={0.15}>
            <Link
              href="/projects"
              className="px-8 py-3 text-center border border-(--primary-green) font-medium transition hover:bg-(--primary-green) hover:text-black"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 text-center border border-(--primary-blue) font-medium transition hover:bg-(--primary-blue) hover:text-black"
            >
              Work With Us
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-(--primary-black)  px-6 py-20 text-(--white) md:px-16 md:py-50 mt-20">
        <ScrollReveal className="mx-auto max-w-7xl">
          <h2 className="max-w-6xl text-2xl font-bold leading-tight md:text-5xl">
            <WordReveal text="DESIGNING" />{" "}
            <span className="relative inline-block px-3 py-1">
              <WordReveal
                text="ARCHITECTURE"
                delay={0.08}
                className="relative z-10 px-1"
              />
              <motion.svg
                className="hand-drawn-circle pointer-events-none absolute -inset-x-5 -bottom-4 -top-5 z-0 h-[calc(100%+2.25rem)] w-[calc(100%+2.5rem)] md:-inset-x-10 md:-bottom-8 md:-top-9 md:h-[calc(100%+4.25rem)] md:w-[calc(100%+5rem)]"
                viewBox="0 0 370 120"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.ellipse
                  cx="190"
                  cy="60"
                  rx="149"
                  ry="50"
                  initial={{ pathLength: 0, opacity: 0, rotate: -4, scale: 0.96 }}
                  whileInView={{ pathLength: 1, opacity: 1, rotate: -4, scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 1.1, ease: "easeOut", delay: 0.7 }}
                />
              </motion.svg>
            </span>{" "}
            <WordReveal text="THAT CREATES LASTING" delay={0.16} />{" "}
            <span className="relative inline-block pb-3">
              <WordReveal text="IMPACT." delay={0.24} />
              <motion.svg
                className="hand-drawn-wiggle pointer-events-none absolute -bottom-1 left-0 h-4 w-full"
                viewBox="0 0 180 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 10C18 3 31 17 46 9C61 1 75 16 90 9C106 2 119 16 134 9C150 2 163 15 177 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.85, ease: "easeOut", delay: 1.05 }}
                />
              </motion.svg>
            </span>
          </h2>
          <p className="mt-4 max-w-4xl text-md text-neutral-300 md:text-lg">
            At ROVEB, we share a singular goal: creating buildings that transform communities and enhance the lives of the people who use them every day. Whether providing critical services or expanding the frontiers of knowledge, our work is designed to leave a legacy.
          </p>
        </ScrollReveal>
      </section>

      <section className="text-white">
        <div className="relative min-h-[720px] border-white/10">
          
          <div className="relative z-20 mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:px-14">
          <ScrollReveal className=" text-center">
            <h2 className="text-3xl font-bold  md:text-5xl">
                <WordReveal text="Our Core" /> <span className="text-(--primary-green)"><WordReveal text="Expertise" delay={0.12} /></span>
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/80 md:text-base">
                Our approach integrates multiple essential roles to bring your vision to life.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-4">
              {expertiseAreas.map((area) => (
                <ScrollReveal
                  key={area.id}
                  delay={Number(area.id) * 0.06}
                >
                <article
                  onMouseEnter={() => setActiveExpertise(area.id)}
                  onMouseLeave={() => setActiveExpertise((current) => (current === area.id ? null : current))}
                  className={`group relative self-start overflow-hidden rounded-[2rem] border p-6 backdrop-blur-[2px] transition-all duration-300 ${
                    activeExpertise === area.id
                      ? "min-h-[26rem] border-white/30 bg-white text-black shadow-[0_24px_80px_rgba(0,0,0,0.32)]"
                      : "min-h-[20rem] border-(--primary-green)/45 bg-white/10 text-white hover:border-white/25 hover:bg-white/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveExpertise((current) => (current === area.id ? null : area.id))
                    }
                    aria-expanded={activeExpertise === area.id}
                    className="absolute inset-0 z-20 cursor-pointer md:hidden"
                  >
                    <span className="sr-only">Toggle {area.title} details</span>
                  </button>

                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br transition-opacity duration-300 ${area.accent} ${
                      activeExpertise === area.id ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-6xl leading-none md:text-7xl">
                        {area.id}.
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-[0.65rem] uppercase tracking-[0.28em] transition-colors ${
                          activeExpertise === area.id
                            ? "border-black/10 bg-black/5 text-black/70"
                            : "border-white/15 bg-white/5 text-white/60"
                        }`}
                      >
                        {area.label}
                      </span>
                    </div>

                    <div
                      className={`transition-all duration-300 ${
                        activeExpertise === area.id ? "space-y-5" : "space-y-3"
                      }`}
                    >
                      <div
                        className={`overflow-hidden rounded-[1.5rem] bg-black/90 transition-all duration-300 ${
                          activeExpertise === area.id
                            ? "h-40 opacity-100"
                            : "h-0 opacity-0"
                        }`}
                      >
                        <div className="flex h-full items-end bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.9),rgba(255,255,255,0.05)_28%,transparent_42%),linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0)_50%),linear-gradient(180deg,#1b1b1b_0%,#050505_100%)] p-5">
                          <div className="h-16 w-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
                        </div>
                      </div>

                      <div>
                        <h3 className="text-3xl font-semibold leading-tight md:mt-20 md:text-4xl group-hover:mt-0">
                          {area.title}
                        </h3>
                        <p
                          className={`mt-4 max-w-sm text-sm leading-relaxed md:text-base ${
                            activeExpertise === area.id
                              ? "max-h-40 opacity-100 text-black/65"
                              : "max-h-0 opacity-0 text-white/0"
                          } overflow-hidden transition-all duration-300`}
                        >
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-6 py-18 text-white md:px-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
          <h2 className=" text-2xl text-center font-bold md:text-5xl">
            <WordReveal text="View Our" /> <span className="text-(--primary-blue)"><WordReveal text="Projects" delay={0.12} /></span>
          </h2>
          <p className="text-center text-md md:text-md mt-2 text-neutral-400">
            Spaces designed to last, inspire, and connect
          </p>
          </ScrollReveal>

          <ProjectReel />

          <ScrollReveal className="mt-2 flex justify-end" delay={0.12}>
            <Link
              href="/projects"
              className="border border-(--primary-green) px-4 py-2 text-sm font-medium transition hover:bg-(--primary-green) hover:text-black"
            >
              View all projects
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-30 md:px-16 md:py-40">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-6 text-center">
            <h2 className="text-2xl text-white fotn-bold md:text-5xl">
              <WordReveal text="Explore Our" /> <span className="text-(--primary-blue)"><WordReveal text="Partners" delay={0.12} /></span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-6 text-white md:grid-cols-2">
            {partners.map((partner, index) => (
              <ScrollReveal key={partner.slug} delay={index * 0.08}>
              <Link
                key={partner.slug}
                href={partner.href}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-black transition duration-300 hover:-translate-y-1 hover:border-(--primary-blue)/55"
              >
                <div className="flex h-full flex-col justify-between p-6 md:min-h-50 md:p-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                      {partner.eyebrow}
                    </p>
                    <div className="mt-8 rounded-[1.75rem] border border-white/8 bg-black/90 p-6 md:p-4">
                    <div className="relative mx-auto aspect-20/8 overflow-hidden">
                      <Image
                        src={partner.logo}
                        alt={`${partner.shortName} logo`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                    <h3 className="mt-4 text-3xl font-semibold uppercase md:text-4xl">
                      {partner.shortName}
                    </h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] text-(--primary-green)">
                      {partner.since}
                    </p>
                    <p className="mt-5 max-w-md text-sm leading-7 text-white/70 md:text-base">
                      {partner.summary}
                    </p>
                    <span className="mt-8 inline-flex items-center border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/78 transition group-hover:border-(--primary-blue) group-hover:text-white">
                      Explore Partner
                    </span>
                  </div>

                  
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative  overflow-hidden px-6 py-16 md:px-12  ">
        <Image
          src="/banner.png"
          alt="banner image for call to action"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />

        <ScrollReveal className="relative w-full z-20 items-center text-center flex flex-col gap-4 md:flex-row ">
          <div className="w-full items-center ">

            <h2 className="mt-3 text-2xl font-bold uppercase md:text-5xl text-center">
              <WordReveal text="Ready To Start A Project?" />
            </h2>
            <p className=" text-sm md:text-md text-center text-gray-200 text-wrap">
              Every standout projects starts with a simple conversation. <br className="hidden md:flex" />
              Tell us your vision, and we will reach out personally to execute!
            </p>

            <Link
            href="/contact"
            className="inline-flex w-fit items-center justify-center border border-(--primary-green) px-6 py-4 text-sm uppercase tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black mt-5"
          >
            Contact Us
          </Link>
          </div>

          
        </ScrollReveal>
      </section>
    </div>
  );
}

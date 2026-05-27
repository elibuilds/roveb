import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";
import WordReveal from "../../components/WordReveal";
import { partners } from "../../lib/partners";
import { projects } from "../../lib/projects";

const manifestoLines = [
  "From its inception in 2017, ROVEB has pursued one singular goal: creating lasting impact through design.",
  "Our design, expertise, technical systems, planning, and documentation work together as one unified team.",
  "We bring solution-driven thinking, research, innovation, and technical clarity to timeless design outcomes.",
];

const studioPillars = [
  {
    number: "01",
    title: "Design [Conceptual]",
    copy:
      "We provide strong design concepts for construction projects, shaped through research, critical thinking, and a constant pursuit of timeless outcomes.",
  },
  {
    number: "02",
    title: "Technical Drafting",
    copy:
      "Technical systems, drafting, planning, and documentation help translate design intent into clear, buildable direction for every stage of the project.",
  },
  {
    number: "03",
    title: "Interior Design",
    copy:
      "We enhance the function and quality of each space by analyzing client needs and goals, then integrating them with our design knowledge through a coordinated methodology.",
  },
];

const capabilities = [
  "Design [Conceptual]",
  "Technical Drafting",
  "Interior Design",
];

const studioStats = [
  { value: "2017", label: "Studio foundation" },
  { value: `${projects.length}+`, label: "Featured projects" },
  { value: `${partners.length}`, label: "Integrated partner studios" },
];

export default function About() {
  return (
    <div className="bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-18 md:px-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(142,255,113,0.14),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(67,161,255,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_28%)]" />

        <div className="relative mx-auto grid">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.4em] text-(--primary-green)">
              About ROVEB
            </p>
            <h1 className="mt-6 text-4xl font-bold uppercase leading-[0.92] md:text-6xl lg:text-7xl">
              <WordReveal text="Built for people who want architecture with clarity, character, and follow-through." />
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
               We are a team of designers and technologists who constantly
                strive for excellence in a developing environment we believe
                holds unlimited potential.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {studioStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-2xl font-semibold text-(--primary-blue) md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/58">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* <div className="grid gap-5">

            <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-white/[0.03]">
              <Image
                src="/banner.png"
                alt="ROVEB project image"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-(--primary-green)">
                  Practice
                </p>
                <p className="mt-3 max-w-sm text-lg font-semibold uppercase leading-tight">
                  Design ideas grounded in research, site understanding, and the realities of delivery.
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)]">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.36em] text-(--primary-blue)">
                Manifesto
              </p>
              <h2 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
                <WordReveal text="A studio built around lasting impact." />
              </h2>
            </ScrollReveal>

            <div className="border-t border-white/10">
              {manifestoLines.map((line, index) => (
                <ScrollReveal key={line} delay={index * 0.08}>
                  <div className="grid gap-4 border-b border-white/10 py-6 md:grid-cols-[80px_minmax(0,1fr)] md:items-start">
                    <p className="text-xs uppercase tracking-[0.28em] text-(--primary-green)">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="max-w-4xl text-xl leading-tight md:text-3xl">
                      {line}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.36em] text-(--primary-green)">
                What We Bring
              </p>
              <h2 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
                <WordReveal text="Specialized design services shaped by one coordinated methodology." />
              </h2>
            </ScrollReveal>
            <ScrollReveal
              className="max-w-xl text-sm leading-7 text-white/68 md:text-base"
              delay={0.1}
            >
              Our design, expertise, technical systems, planning, and
              documentation each play essential and complementary roles in how
              we define and solve project challenges.
            </ScrollReveal>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {studioPillars.map((pillar, index) => (
              <ScrollReveal key={pillar.title} delay={index * 0.08}>
                <article
                  className={`border border-white/10 p-6 md:p-8 ${
                    index === 1
                      ? "bg-linear-to-br from-(--primary-blue)/14 via-white/[0.04] to-transparent"
                      : "bg-white/[0.03]"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-(--primary-blue)">
                    {pillar.number}
                  </p>
                  <h3 className="mt-5 text-3xl font-semibold uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
                    {pillar.copy}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.8fr)]">
          <ScrollReveal className="border border-white/10 bg-black/30 p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.36em] text-(--primary-blue)">
              Capabilities
            </p>
            <div className="mt-6 grid gap-0 border-t border-white/10">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="border-b border-white/10 py-4 text-lg uppercase text-white/84 md:text-xl"
                >
                  {capability}
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid gap-5">
            <ScrollReveal className="border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-(--primary-green)">
                Collaboration
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">
                We analyze your needs and goals, then integrate those findings
                with our design knowledge to produce clear, coordinated
                solutions.
              </p>
            </ScrollReveal>

            <ScrollReveal className="border border-white/10 bg-white/[0.03] p-6 md:p-8" delay={0.08}>
              <p className="text-xs uppercase tracking-[0.3em] text-(--primary-green)">
                Context
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">
                The genesis of our design ideas stems from hours of research
                and familiarization with the diverse variables that shape each
                building site.
              </p>
            </ScrollReveal>

            <ScrollReveal className="border border-white/10 bg-linear-to-br from-(--primary-green)/12 via-white/[0.04] to-transparent p-6 md:p-8" delay={0.16}>
              <p className="text-xs uppercase tracking-[0.3em] text-(--primary-blue)">
                Execution
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">
                Our involvement in your project helps guarantee a finishing that
                meets expectations, supported by knowledge, resources, tenacity,
                and creativity.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.36em] text-(--primary-green)">
              Studio Network
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
              <WordReveal text="A network of alliances that helps us deliver solutions no matter the complexity." />
            </h2>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2">
            {partners
              .slice()
              .reverse()
              .map((partner, index) => (
              <ScrollReveal key={partner.slug} delay={index * 0.08}>
                <article className="group overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:border-(--primary-blue)/50">
                  <div className="grid gap-6 p-6 md:grid-cols-[140px_minmax(0,1fr)] md:p-8">
                    <div className="relative mx-auto aspect-square w-full max-w-[140px] overflow-hidden rounded-full border border-white/10 bg-white">
                      <Image
                        src={partner.logo}
                        alt={`${partner.shortName} logo`}
                        fill
                        className="object-contain p-4"
                      />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-(--primary-blue)">
                        {partner.eyebrow}
                      </p>
                      <h3 className="mt-4 text-3xl font-semibold uppercase">
                        {partner.shortName}
                      </h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.24em] text-(--primary-green)">
                        {partner.since}
                      </p>
                      <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
                        {partner.slug === "roveblur"
                          ? "3D visualization and animation support that helps communicate architectural ideas with clarity and atmosphere."
                          : "Construction management support that helps carry the project through delivery with coordination, control, and finishing awareness."}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-18 md:px-16 md:pb-24">
        <ScrollReveal className="mx-auto grid max-w-7xl gap-8 border border-white/10 bg-linear-to-r from-white/[0.04] via-white/[0.02] to-(--primary-blue)/10 p-8 md:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.36em] text-(--primary-blue)">
              Let&apos;s Build
            </p>
            <h2 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
              <WordReveal text="If the project needs design depth and delivery clarity, we should talk." />
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">
              Explore our process or start the conversation and we will help map
              the right next step.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/process"
              className="border border-(--primary-green) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
            >
              View Process
            </Link>
            <Link
              href="/contact"
              className="border border-(--primary-blue) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-blue) transition hover:bg-(--primary-blue) hover:text-black"
            >
              Start A Project
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

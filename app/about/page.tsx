import Link from "next/link";

const studioStrengths = [
  {
    label: "Design",
    copy:
      "A creative studio specialized in design, drafting, interior design, and construction management, shaped by a constant pursuit of excellence.",
  },
  {
    label: "Technical Systems",
    copy:
      "Planning, documentation, and technical coordination work alongside design to move projects from ideas into buildable, dependable outcomes.",
  },
  {
    label: "Construction Management",
    copy:
      "We coordinate workers, suppliers, timelines, sourcing, and finishing so the design can be delivered with clarity, quality, and control.",
  },
];

const principles = [
  "Design that creates lasting impact for communities and the people who use each space every day.",
  "Systematic, coordinated methodology grounded in research, technical clarity, and critical thinking.",
  "Strategic collaboration across design, interiors, documentation, and delivery to solve complex project needs.",
];

const teamRoles = [
  {
    title: "Architectural Design",
    description:
      "Spatial thinking, concept direction, and planning decisions that shape each project from first idea to refined form.",
  },
  {
    title: "Interior Design",
    description:
      "Material, atmosphere, and user-focused detailing that bring warmth, function, and identity into every room.",
  },
  {
    title: "Drafting & Documentation",
    description:
      "Measured drawings, technical packages, and permit-ready information that translate vision into construction language.",
  },
  {
    title: "Construction Coordination",
    description:
      "On-site communication, scheduling awareness, and finish-quality oversight that help keep delivery aligned with the design intent.",
  },
];

export default function About() {
  return (
    <div className="bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:px-16 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(67,161,255,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(142,255,113,0.14),transparent_28%)]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.4em] text-(--primary-blue)">
            About ROVEB
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:items-end">
            <div>
              <h1 className="max-w-5xl text-3xl font-bold uppercase leading-none md:text-5xl lg:text-6xl">
                Designing lasting impact through architecture, interiors, and delivery.
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/72 md:text-base">
              From inception in 2017, ROVEB has pursued one shared goal:
              creating meaningful spaces that transform communities and support
              the people who use them every day.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              The Studio
            </p>
            <h2 className="max-w-4xl text-2xl font-semibold uppercase md:text-4xl">
              A unified team where design, expertise, planning, documentation,
              and construction management work together.
            </h2>
            <div className="max-w-4xl space-y-5 text-sm leading-7 text-white/70 md:text-base">
              <p>
                Our work is built on complementary disciplines. Design shapes
                the idea, technical systems make it buildable, planning creates
                momentum, and project coordination keeps the outcome aligned
                from concept to construction.
              </p>
              <p>
                We approach each commission with solution-driven critical
                thinking, innovation, and a deep respect for the people who
                will live, work, or gather within the finished space.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {principles.map((principle, index) => (
              <div
                key={principle}
                className="border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-(--primary-blue)">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              What We Do
            </p>
            <h2 className="text-2xl font-semibold uppercase md:text-4xl">
              Integrated services that move projects from intent to reality.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {studioStrengths.map((item) => (
              <article
                key={item.label}
                className="min-h-64 border border-white/10 bg-black/35 p-6 transition duration-300 hover:border-(--primary-green)/50"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-(--primary-blue)">
                  {item.label}
                </p>
                <p className="mt-5 text-sm leading-7 text-white/70 md:text-base">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                Meet The Team
              </p>
              <h2 className="mt-4 text-2xl font-semibold uppercase md:text-4xl">
                The disciplines behind every ROVEB project.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/66">
              We work as one studio, combining creative thinking with technical
              precision so each project can move confidently from concept to
              completion.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {teamRoles.map((role, index) => (
              <article
                key={role.title}
                className="border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-(--primary-green)">
                  Team {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-2xl font-semibold uppercase">
                  {role.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  {role.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-18 md:px-16 md:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border border-white/10 bg-linear-to-r from-white/[0.04] to-white/[0.02] p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
              How We Work
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase md:text-4xl">
              See the process that carries each project from pre-design to construction.
            </h2>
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
        </div>
      </section>
    </div>
  );
}

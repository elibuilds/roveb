import Image from "next/image";
import ScrollReveal from "../ScrollReveal";
import Button from "../ui/Button";
import { projects } from "../../lib/projects";
import { toTitleCase } from "../../lib/site";

const featured = projects.slice(0, 4);

/**
 * Selected projects as full-screen slides. Each slide sticks to the top of the
 * screen so the next one slides over it as you scroll; nothing moves on a timer.
 */
export default function ProjectStack() {
  return (
    <section aria-labelledby="projects-title">
      <div className="px-6 pb-14 md:px-16 md:pb-20">
        <ScrollReveal className="mx-auto grid max-w-8xl gap-8 border-t border-white/10 pt-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-blue">Selected projects</p>
            <h2 id="projects-title" className="mt-6 text-display font-medium">
              Selected <span className="accent text-green">work.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-6 md:items-end md:text-right">
            <p className="max-w-md text-base leading-relaxed text-white/60">
              Residences, apartments and housing across Greater Accra, the Central
              Region and the Ashanti Region.
            </p>
            <Button href="/projects" variant="link">
              All projects
            </Button>
          </div>
        </ScrollReveal>
      </div>

      <div>
        {featured.map((project, index) => {
          const title = toTitleCase(project.title);
          return (
            <article
              key={project.slug}
              aria-labelledby={`project-${project.slug}`}
              className="sticky top-0 isolate flex h-svh shadow-[0_-30px_60px_rgba(0,0,0,0.45)] min-h-[34rem] items-end overflow-hidden px-6 pb-10 text-white md:px-16 md:pb-16"
            >
              <Image
                src={project.heroImage}
                alt={`${title} render`}
                fill
                sizes="100vw"
                className="-z-10 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/25 via-45% to-black/45" />

              <div className="absolute left-6 right-6 top-24 flex items-center gap-4 md:left-16 md:top-28">
                <span className="eyebrow tabular-nums text-white">
                  {String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                </span>
                <span className="relative h-px w-32 bg-white/25 md:w-44">
                  <span
                    className="absolute inset-y-0 left-0 bg-green"
                    style={{ width: `${((index + 1) / featured.length) * 100}%` }}
                  />
                </span>
              </div>

              <div className="mx-auto flex w-full max-w-8xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="max-w-4xl [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]">
                  <p className="eyebrow text-white/90">
                    {project.category} · {toTitleCase(project.location)}
                  </p>
                  <h3 id={`project-${project.slug}`} className="mt-4 text-display font-medium uppercase">
                    {project.title}
                  </h3>
                </div>
                <Button
                  href={`/projects/${project.slug}`}
                  variant="outline"
                  arrow
                  aria-label={`View project: ${title}`}
                  className="shrink-0 bg-black/20 backdrop-blur-sm"
                >
                  View project
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

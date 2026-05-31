import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/ScrollReveal";
import WordReveal from "../../components/WordReveal";
import { projects } from "../../lib/projects";

export default function Projects() {
  return (
    <div className="bg-(--primary-black) text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:px-16 md:py-28">
        <div className="absolute inset-0">
          <Image
            src="/collage.png"
            alt="ROVEB projects collage"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/85 to-black" />
        </div>

        <ScrollReveal className="relative mx-auto max-w-7xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-(--primary-blue)">
            Selected Works
          </p>
          <div className="mt-6 grid gap-8 lg:items-end">
            <div>
              <h1 className="mx-auto max-w-5xl text-2xl font-semibold uppercase leading-none md:text-3xl lg:text-5xl">
                <WordReveal text="A refined look into residential architecture and spatial storytelling." />
              </h1>
            </div>
    
          </div>
        </ScrollReveal>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.06}>
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block overflow-hidden border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-1 hover:border-(--primary-green)/60 hover:bg-white/[0.05]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/15 to-transparent" />
                <div className="absolute left-5 top-5 border border-white/15 bg-black/35 px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/70 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.26em] text-white/70">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-medium md:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-(--primary-green)">
                    Project Detail
                  </p>
                  <p className="mt-2 max-w-md text-justify text-sm leading-6 text-white/72 md:text-left">
                    {project.projectDetail}
                  </p>
                </div>
              </div>
            </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

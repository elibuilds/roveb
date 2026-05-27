import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../../components/ScrollReveal";
import WordReveal from "../../../components/WordReveal";
import { getProjectBySlug, projects } from "../../../lib/projects";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasDivisions = Boolean(project.divisions?.length);

  return (
    <div className="bg-black text-white">
      <section className="relative min-h-[78vh] overflow-hidden border-b border-white/10">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/55 to-black" />

        <ScrollReveal className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-6 py-16 md:px-16 md:py-24">
          <Link
            href="/projects"
            className="mb-8 w-fit text-xs uppercase tracking-[0.3em] text-white/72 transition hover:text-(--primary-green)"
          >
            Back to projects
          </Link>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.38em] text-(--primary-blue)">
                {project.category}
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold uppercase leading-none md:text-6xl">
                <WordReveal text={project.title} />
              </h1>
            </div>
            <div className="space-y-4 border border-white/10 bg-black/35 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.26em] text-white/60">
                <span>{project.location}</span>
                <span>{project.year}</span>
              </div>
              <p className="text-base leading-7 text-white/78">
                {project.summary}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="px-6 py-14 md:px-16 md:py-20">
        {hasDivisions ? (
          <div className="mx-auto flex max-w-8xl flex-col gap-14">
            {project.divisions?.map((division, divisionIndex) => (
              <ScrollReveal
                key={`${project.slug}-${division.title}-${divisionIndex}`}
                className="space-y-6"
              >
                <div className="max-w-3xl space-y-3">
                  <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
                    Division {String(divisionIndex + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-2xl font-semibold uppercase md:text-4xl">
                    <WordReveal text={division.title} />
                  </h2>
                  {division.summary ? (
                    <p className="text-sm leading-7 text-white/72 md:text-base">
                      {division.summary}
                    </p>
                  ) : null}
                </div>

                <div className="grid max-w-8xl gap-5 md:grid-cols-2">
                  {division.images.map((image, imageIndex) => (
                    <ScrollReveal
                      key={`${project.slug}-${division.title}-${image.src}-${imageIndex}`}
                      delay={imageIndex * 0.06}
                    >
                      <figure className="grid gap-2 border border-white/10 bg-white/[0.02] p-4 md:p-6">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover"
                            sizes="100vw"
                          />
                        </div>
                      </figure>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="mx-auto grid max-w-8xl gap-5 md:grid-cols-2">
            {project.images.map((image, index) => (
              <ScrollReveal
                key={`${project.slug}-${image.src}-${index}`}
                delay={index * 0.06}
              >
                <figure className="grid gap-2 border border-white/10 bg-white/[0.02] p-4 md:p-6">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                  </div>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

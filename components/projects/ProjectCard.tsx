import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "../ui/Button";
import type { Project } from "../../lib/projects";
import { toTitleCase } from "../../lib/site";

type ProjectCardProps = {
  project: Project;
  /** Sizing for the image frame, e.g. "aspect-3/2". */
  frameClassName?: string;
  headingLevel?: "h2" | "h3";
  /** How wide the card is on screen, so the browser fetches a fitting image size. */
  sizes?: string;
};

export default function ProjectCard({
  project,
  frameClassName = "aspect-3/2",
  headingLevel: Heading = "h2",
  sizes = "(min-width: 768px) 33vw, 100vw",
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-surface ${frameClassName}`}>
        <Image
          src={project.heroImage}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {project.status ? (
          <span className="eyebrow absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-white backdrop-blur-sm">
            {project.status}
          </span>
        ) : null}
        <span className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-green text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowIcon className="size-4 -rotate-45" />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <Heading className="text-xl font-medium leading-tight tracking-tight transition-colors group-hover:text-green md:text-2xl">
            {toTitleCase(project.title)}
          </Heading>
          <p className="mt-2 text-sm text-white/60">{toTitleCase(project.location)}</p>
        </div>
        <span className="eyebrow mt-2 shrink-0 text-white/60">{project.year}</span>
      </div>
    </Link>
  );
}

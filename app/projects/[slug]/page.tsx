import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCard from "../../../components/projects/ProjectCard";
import ProjectGallery, { type GalleryGroup } from "../../../components/projects/ProjectGallery";
import ProjectOverview from "../../../components/projects/ProjectOverview";
import { ArrowIcon } from "../../../components/ui/Button";
import {
  getNextProject,
  getProjectBySlug,
  getSimilarProjects,
  projects,
  type Project,
} from "../../../lib/projects";
import { pageMetadata, toTitleCase } from "../../../lib/site";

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

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = toTitleCase(project.title);

  return pageMetadata({
    title,
    description: `${toTitleCase(project.projectDetail).replaceAll(" | ", "; ")} in ${toTitleCase(project.location)}. A ${project.category.toLowerCase()} project by ROVEB.`,
    path: `/projects/${project.slug}/`,
    image: { url: project.heroImage, alt: `${title} render` },
  });
}

/** The hero image moves to the end of its group so it doesn't appear twice in a row. */
function galleryGroups(project: Project): GalleryGroup[] {
  const groups: GalleryGroup[] = project.divisions?.length
    ? project.divisions.map(({ title, images }) => ({ title: toTitleCase(title), images }))
    : [{ images: project.images }];

  return groups.map((group) => ({
    ...group,
    images: [
      ...group.images.filter((image) => image.src !== project.heroImage),
      ...group.images.filter((image) => image.src === project.heroImage),
    ],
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

  const title = toTitleCase(project.title);
  const next = getNextProject(project.slug);

  return (
    <article>
      <header className="relative isolate -mt-[4.75rem] flex min-h-svh flex-col justify-between overflow-hidden px-6 pb-10 pt-28 md:px-16 md:pb-16">
        <Image
          src={project.heroImage}
          alt={`${title} render`}
          fill
          preload
          fetchPriority="high"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/20 via-50% to-black/50" />

        <div className="mx-auto w-full max-w-8xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 text-sm font-medium text-white transition-colors hover:text-green"
          >
            <ArrowIcon className="size-4 rotate-180" />
            All projects
          </Link>
        </div>

        <div className="mx-auto w-full max-w-8xl [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]">
          <h1 className="max-w-5xl text-display font-medium uppercase">{project.title}</h1>
          <p className="mt-5 text-base text-white/85">
            {toTitleCase(project.location)} · {project.year}
          </p>
        </div>
      </header>

      <ProjectOverview project={project} />
      <ProjectGallery groups={galleryGroups(project)} />

      <section aria-labelledby="similar-title" className="px-6 pb-24 md:px-16 md:pb-32">
        <div className="mx-auto max-w-8xl border-t border-white/10 pt-12 md:pt-16">
          <h2 id="similar-title" className="text-display-sm font-medium">
            Similar <span className="accent text-green">projects.</span>
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {getSimilarProjects(project).map((other) => (
              <li key={other.slug}>
                <ProjectCard project={other} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="group relative isolate flex min-h-[60svh] items-end overflow-hidden px-6 py-10 md:px-16 md:py-16"
      >
        <Image
          src={next.heroImage}
          alt=""
          fill
          className="-z-10 object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 to-black/30" />
        <div className="mx-auto flex w-full max-w-8xl items-end justify-between gap-8">
          <div>
            <p className="text-base text-white/85">Next project</p>
            <p className="mt-3 max-w-4xl text-display font-medium uppercase transition-colors group-hover:text-green">
              {next.title}
            </p>
          </div>
          <span className="hidden size-14 shrink-0 items-center justify-center rounded-full bg-green text-ink sm:inline-flex">
            <ArrowIcon className="size-5" />
          </span>
        </div>
      </Link>
    </article>
  );
}

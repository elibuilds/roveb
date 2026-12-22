import { projectTypes, type Project } from "../../lib/projects";
import { toTitleCase } from "../../lib/site";

/** The light section under the hero: one sentence on the left, details on the right. */
export default function ProjectOverview({ project }: { project: Project }) {
  const typeNames = projectTypes
    .filter((type) => project.types.includes(type.id))
    .map((type) => type.name);
  const location = toTitleCase(project.location);

  // Rows without a value are left out.
  const rows: { label: string; values: string[] }[] = [
    { label: "Location", values: [location] },
    { label: "Type", values: [[project.category, ...typeNames].join(", ")] },
    { label: "Scope", values: project.projectDetail.split(" | ").map(toTitleCase) },
    { label: "Year", values: [project.year] },
    { label: "Surface", values: project.surface ? [project.surface] : [] },
    { label: "Status", values: project.status ? [project.status] : [] },
    { label: "Services", values: project.services ?? [] },
    { label: "Team", values: project.team ?? [] },
  ].filter((row) => row.values.length > 0);

  return (
    <section aria-labelledby="overview-title" className="bg-paper px-6 py-20 text-ink md:px-16 md:py-28">
      <div className="mx-auto grid max-w-8xl gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <h2 id="overview-title" className="max-w-xl text-display-sm font-medium">
            {typeNames.join(" and ").toLowerCase().replace(/^./, (c) => c.toUpperCase())} in{" "}
            <span className="accent">{location}.</span>
          </h2>
          {project.concept ? (
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/75">{project.concept}</p>
          ) : null}
        </div>

        <dl className="border-t border-ink/15">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/15 py-4 md:grid-cols-[10rem_1fr]"
            >
              <dt className="text-sm text-ink/60">{row.label}</dt>
              <dd className="space-y-1 text-base">
                {row.values.map((value) => (
                  <p key={value}>{value}</p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

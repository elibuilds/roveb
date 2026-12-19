import ProjectIndex from "../../components/projects/ProjectIndex";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected residential projects by ROVEB, including residences, apartments, and housing across Greater Accra, the Central Region, and the Ashanti Region.",
  path: "/projects/",
});

export default function Projects() {
  return (
    <>
      <section className="px-6 pb-14 pt-20 md:px-16 md:pb-20 md:pt-28">
        <div className="mx-auto grid max-w-8xl gap-8 md:grid-cols-2 md:items-end">
          <h1 className="text-display-xl font-medium">
            Our <span className="accent text-green">projects.</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-white/65 md:justify-self-end">
            Residences, apartments and housing across Greater Accra, the Central
            Region and the Ashanti Region.
          </p>
        </div>
      </section>

      <ProjectIndex />
    </>
  );
}

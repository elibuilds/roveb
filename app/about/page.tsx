import Image from "next/image";
import ScrollReveal from "../../components/ScrollReveal";
import Button from "../../components/ui/Button";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Since 2017, ROVEB has pursued one goal: creating lasting impact through design. Meet the studio behind our conceptual design, technical drafting, and interior design work.",
  path: "/about/",
});

const manifestoLines = [
  "From its inception in 2017, ROVEB has pursued one singular goal: creating lasting impact through design.",
  "Our design, expertise, technical systems, planning, and documentation work together as one unified team.",
  "We bring solution-driven thinking, research, innovation, and technical clarity to timeless design outcomes.",
];

const services = [
  {
    title: "Conceptual Design",
    copy: "We provide strong design concepts for construction projects, shaped through research, critical thinking, and a constant pursuit of timeless outcomes.",
  },
  {
    title: "Technical Drafting",
    copy: "Technical systems, drafting, planning, and documentation help translate design intent into clear, buildable direction for every stage of the project.",
  },
  {
    title: "Interior Design",
    copy: "We enhance the function and quality of each space by analyzing client needs and goals, then integrating them with our design knowledge through a coordinated methodology.",
  },
];

const principles = [
  {
    title: "Collaboration",
    copy: "We analyze your needs and goals, then integrate those findings with our design knowledge to produce clear, coordinated solutions.",
  },
  {
    title: "Context",
    copy: "The genesis of our design ideas stems from hours of research and familiarization with the diverse variables that shape each building site.",
  },
  {
    title: "Execution",
    copy: "Our involvement in your project helps guarantee a finish that meets expectations, supported by knowledge, resources, tenacity, and creativity.",
  },
];

// Add a `linkedin` URL to show a profile link under the role.
const teamMembers: { name: string; role: string; image: string; linkedin?: string }[] = [
  {
    name: "Kingdom Gbevor",
    role: "Design Technologist and Visual Artist",
    image: "/profile.png",
  },
];

export default function About() {
  return (
    <>
      <section className="px-6 pb-16 pt-20 md:px-16 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-8xl">
          <h1 className="max-w-6xl text-display font-medium">
            Shaping the future through impactful design and{" "}
            <span className="accent text-green">timeless spaces.</span>
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/70 md:ml-auto md:mt-14">
            We are a team of designers and technologists who constantly strive for
            excellence in a developing environment we believe holds unlimited potential.
          </p>
        </div>
      </section>

      <div className="relative h-[60svh] overflow-hidden bg-surface md:h-[85svh]">
        <Image
          src="/projects/prampram/IRR.2.jpg"
          alt="Prampram Residence render by ROVEB"
          fill
          preload
          className="object-cover"
        />
      </div>

      <section aria-labelledby="manifesto-title" className="bg-paper px-6 py-20 text-ink md:px-16 md:py-32">
        <div className="mx-auto grid max-w-8xl gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-20">
          <h2 id="manifesto-title" className="text-display-sm font-medium md:sticky md:top-28 md:self-start">
            A studio built around <span className="accent">lasting impact.</span>
          </h2>
          <div className="border-t border-ink/15">
            {manifestoLines.map((line) => (
              <ScrollReveal key={line} className="border-b border-ink/15 py-8 md:py-10">
                <p className="text-xl leading-snug tracking-tight md:text-3xl md:leading-snug">{line}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="px-6 py-20 md:px-16 md:py-32">
        <div className="mx-auto max-w-8xl">
          <h2 id="services-title" className="max-w-4xl text-display font-medium">
            Specialized services, one coordinated{" "}
            <span className="accent text-green">methodology.</span>
          </h2>
          <ul className="mt-14 border-t border-white/10 md:mt-20">
            {services.map((service) => (
              <li key={service.title} className="border-b border-white/10">
                <ScrollReveal y={16} className="grid gap-4 py-8 md:grid-cols-2 md:gap-20 md:py-10">
                  <h3 className="text-display-sm font-medium">{service.title}</h3>
                  <p className="max-w-xl text-base leading-relaxed text-white/65 md:pt-2">{service.copy}</p>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-surface px-6 py-20 md:px-16 md:py-28">
        <div className="mx-auto max-w-8xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="principles-title" className="text-display-sm font-medium">
              How we <span className="accent text-green">work.</span>
            </h2>
            <Button href="/process" variant="link">
              See our process
            </Button>
          </div>
          <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {principles.map((principle) => (
              <div key={principle.title}>
                <dt className="text-xl font-medium tracking-tight">{principle.title}</dt>
                <dd className="mt-3 text-base leading-relaxed text-white/65">{principle.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="team-title" className="px-6 py-20 md:px-16 md:py-32">
        <div className="mx-auto grid max-w-8xl gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-20">
          <h2 id="team-title" className="text-display font-medium md:sticky md:top-28 md:self-start">
            The <span className="accent text-green">team.</span>
          </h2>
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
            {teamMembers.map((member) => (
              <li key={member.name}>
                <div className="relative aspect-4/5 w-full overflow-hidden bg-surface">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{member.name}</h3>
                  <p className="mt-2 text-base text-white/65">{member.role}</p>
                  {member.linkedin ? (
                    <div className="mt-8">
                      <Button href={member.linkedin} variant="outline" arrow>
                        LinkedIn
                      </Button>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

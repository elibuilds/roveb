import Link from "next/link";
import ProcessTimeline from "../../components/ProcessTimeline";
import ScrollReveal from "../../components/ScrollReveal";
import WordReveal from "../../components/WordReveal";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Our Process",
  description:
    "How ROVEB works, from the first introduction meeting through pre-design, design, technical drawings, and permits to construction support.",
  path: "/process/",
});

const processSteps = [
  {
    id: "introduction-meeting",
    step: "01",
    title: "Introduction Meeting",
    summary:
      "Every project begins with a consultation. It is our opportunity to understand the people behind the project, the goals driving it, and whether the fit feels right before moving forward.",
    bullets: [
      "We meet to learn more about your project, family, priorities, and expectations.",
      "This first conversation builds confidence and clarity before design work begins.",
    ],
  },
  {
    id: "pre-design",
    step: "02",
    title: "Pre-Design",
    summary:
      "Before drawing starts, we build a detailed understanding of your needs, wish list, property conditions, and the regulations that shape what is possible.",
    bullets: [
      "We study your lifestyle, functional needs, design preferences, and inspiration references.",
      "We assess the site, take measurements, review views, orientation, topography, and existing conditions.",
      "We research the zoning bylaws and property-specific rules that must guide the design.",
    ],
  },
  {
    id: "design",
    step: "03",
    title: "Design",
    summary:
      "Using everything gathered in pre-design, we create the initial concept and refine it through feedback until the direction feels resolved and fully aligned with your vision.",
    bullets: [
      "Initial concepts can include sketch drawings, floor plans, graphic site plans, and 3D models.",
      "We develop the design through several rounds of feedback and revisions to reach the right outcome.",
    ],
  },
  {
    id: "technical-drawings",
    step: "04",
    title: "Technical Drawings",
    summary:
      "Once the concept is approved, we produce the detailed drawings and construction documents required for engineering coordination, approvals, and building execution.",
    bullets: [
      "Blueprints and technical documents are prepared to communicate the design accurately.",
      "Structural, mechanical, and electrical coordination are integrated at this stage.",
    ],
  },
  {
    id: "permits-approvals",
    step: "05",
    title: "Permits & Approvals",
    summary:
      "Our team manages the approval path on your behalf, coordinating the documents and supporting reports required to move the project toward construction readiness.",
    bullets: [
      "This can include building permits, geotechnical reports, fire reports, and environmental permits.",
      "Where required, we also coordinate permits tied to roads, site servicing, or other authorities.",
    ],
  },
  {
    id: "construction",
    step: "06",
    title: "Construction Support",
    summary:
      "During construction, we stay involved to support communication between client, builder, and technical team so the design intent can be carried through with fewer surprises on site.",
    bullets: [
      "Pre-construction coordination helps establish clear communication before site work begins.",
      "We remain available to respond to site questions and concerns during the build process.",
    ],
  },
];

export default function ProcessPage() {
  return (
    <div className="bg-black text-white">
      

      <ProcessTimeline steps={processSteps} />

      <section className="px-6 pb-18 md:px-16 md:pb-24">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-4 border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              Ready To Begin
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase md:text-4xl">
              <WordReveal text="Share your project and we will guide you into the right next step." />
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="border border-(--primary-green) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
            >
              Contact ROVEB
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

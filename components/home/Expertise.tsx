import ScrollReveal from "../ScrollReveal";

const expertiseAreas = [
  {
    title: "Conceptual Design",
    label: "Vision",
    description:
      "We shape the project's first strong idea, aligning spatial intent, function, and identity before design development begins.",
  },
  {
    title: "Technical Drafting",
    label: "Precision",
    description:
      "Clear technical drawings translate design thinking into buildable direction, helping consultants and contractors move with confidence.",
  },
  {
    title: "Interior Design",
    label: "Experience",
    description:
      "Material, lighting, and spatial decisions are curated together so interiors feel intentional, memorable, and deeply human.",
  },
  {
    title: "3D Visualization",
    label: "Clarity",
    description:
      "High-quality visualizations let you test atmosphere, scale, and design decisions early, long before construction starts.",
  },
];

export default function Expertise() {
  return (
    <section aria-labelledby="expertise-title" className="px-6 py-24 md:px-16 md:py-36">
      <div className="mx-auto max-w-8xl">
        <ScrollReveal className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-green">What we do</p>
            <h2 id="expertise-title" className="mt-6 text-display font-medium">
              Our core <span className="accent text-green">expertise.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/60 md:justify-self-end md:text-right">
            Our approach integrates multiple essential roles to bring your vision to life.
          </p>
        </ScrollReveal>

        <ol className="mt-14 border-t border-white/10 md:mt-20">
          {expertiseAreas.map((area, index) => (
            <li key={area.title} className="border-b border-white/10">
              <ScrollReveal delay={index * 0.05} y={16}>
                <div className="group grid gap-3 py-8 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-8 md:py-10">
                  <span className="font-mono text-sm text-white/55 md:pt-3 transition-colors group-hover:text-green">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-display-sm font-medium transition-colors group-hover:text-green">
                    {area.title}
                  </h3>
                  <div className="md:pt-2">
                    <p className="eyebrow text-blue">{area.label}</p>
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-white/65">
                      {area.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

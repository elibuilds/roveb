import ContactForm from "../../components/ContactForm";
import { contactEmail } from "../../lib/navigation";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell us about your project. Request a design consultation, custom home design, interior renovation, or construction management from ROVEB.",
  path: "/contact/",
});

const expectations = [
  {
    title: "Consultation first",
    copy: "Every inquiry starts with a conversation about scope, goals, timeline, and constraints before we recommend next steps.",
  },
  {
    title: "Quote-ready briefs",
    copy: "Share your project details once and we can respond with a clearer direction on design services, deliverables, and pricing.",
  },
  {
    title: "Multi-disciplinary support",
    copy: "Design, interiors, visualization, and coordination.",
  },
];

export default function Contact() {
  return (
    <section className="px-6 pb-24 pt-20 md:px-16 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-8xl">
        <h1 className="text-display-xl font-medium">
          Tell us about <span className="accent text-green">the project.</span>
        </h1>

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-24">
          <ContactForm />

          <div>
            <h2 className="text-xl font-medium tracking-tight">Prefer email?</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/65">
              If you already have a written brief, drawings, or references prepared, reach
              out directly and we will guide you from there.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-5 inline-block text-xl text-green underline decoration-green/40 underline-offset-8 transition-colors hover:decoration-green md:text-2xl"
            >
              {contactEmail}
            </a>

            <dl className="mt-14 border-t border-white/10">
              {expectations.map((item) => (
                <div key={item.title} className="border-b border-white/10 py-6">
                  <dt className="text-base font-medium">{item.title}</dt>
                  <dd className="mt-2 max-w-md text-base leading-relaxed text-white/65">{item.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

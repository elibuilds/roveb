import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../../components/ScrollReveal";
import WordReveal from "../../../components/WordReveal";
import { getPartner, partners } from "../../../lib/partners";
import { pageMetadata } from "../../../lib/site";

type PartnerPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return partners.map((partner) => ({ slug: partner.slug }));
}

export async function generateMetadata({ params }: PartnerPageProps) {
  const { slug } = await params;
  const partner = getPartner(slug);
  if (!partner) return {};

  return pageMetadata({
    title: `${partner.name}: ${partner.eyebrow}`,
    description: partner.summary,
    path: `/partners/${partner.slug}/`,
    image: { url: partner.heroImage, alt: `${partner.name}: ${partner.headline}` },
  });
}

export default async function PartnerPage({ params }: PartnerPageProps) {
  const { slug } = await params;
  const partner = getPartner(slug);

  if (!partner) {
    notFound();
  }

  return (
    <div className="bg-black text-white">
      <section className="partner-grid relative isolate overflow-hidden border-b border-white/10 px-6 py-20 md:px-16 md:py-28">
        <p className="hidden md:flex fixed text-5xl md:text-[17rem] font-semibold uppercase text-center -z-30 text-(--primary-blue)/15">
              {partner.name}
        </p>
        <div className="relative z-10 mx-auto  max-w-7xl gap-12 lg:items-end">
          <ScrollReveal>
            <h1 className="mt-8 text-5xl font-semibold uppercase leading-[0.92] tracking-[0.06em] md:text-6xl lg:text-7xl">
              <WordReveal text={partner.headline} />
            </h1>
            <p className="mt-8 max-w-3xl text-base leading-8 text-white/72 md:text-xl md:leading-9">
              {partner.heroLead}
            </p>
          </ScrollReveal>

         
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <ScrollReveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs uppercase tracking-[0.4em] text-(--primary-green)">
              {partner.advantageTitle}
            </p>
            <h2 className="mt-6 text-4xl font-semibold uppercase leading-none tracking-[-0.045em] md:text-6xl">
              <WordReveal text={partner.focalStatement} />
            </h2>
          </ScrollReveal>

          <div className="grid gap-8">
            <ScrollReveal className="border-l border-white/14 pl-6 md:pl-8">
              <p className="max-w-3xl text-base leading-8 text-white/76 md:text-lg md:leading-9">
                {partner.body}
              </p>
            </ScrollReveal>

            <div className="grid gap-4 md:grid-cols-2">
              <ScrollReveal className="border border-white/10 bg-white/[0.025] p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-white/45">
                  {partner.splitLeftTitle}
                </p>
                <ul className="mt-6 space-y-4">
                  {partner.splitLeftItems.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/10 pb-4 text-lg uppercase tracking-[-0.02em] text-white/72"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal
                delay={0.08}
                className="border border-(--primary-blue)/35 bg-white/[0.035] p-6"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-(--primary-blue)">
                  {partner.splitRightTitle}
                </p>
                <ul className="mt-6 space-y-4">
                  {partner.splitRightItems.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/10 pb-4 text-lg uppercase tracking-[-0.02em] text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="partner-grid relative isolate overflow-hidden border-y border-white/10 px-6 py-16 md:px-16 md:py-24">
        <div className="relative z-10 mx-auto max-w-7xl">
          <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="text-xs uppercase tracking-[0.4em] text-(--primary-green)">
              {partner.expertiseTitle}
            </p>
            
          </ScrollReveal>

          <div
            className={
              partner.expertiseLayout === "grid"
                ? "mt-10 grid gap-10 md:grid-cols-3"
                : "mt-10 border-t border-white/12"
            }
          >
            {partner.expertise.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.08}>
                <article
                  className={
                    partner.expertiseLayout === "grid"
                      ? "h-full border border-white/10 bg-black/70 p-6 backdrop-blur-sm"
                      : "grid gap-2 border-b border-white/12 py-8  md:items-baseline"
                  }
                >
                  
                  <h3 className="text-3xl font-semibold uppercase tracking-[-0.04em] md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-white/68 md:text-base">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-8 border border-white/10 bg-white/[0.025] p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
              Continue Exploring
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase md:text-4xl">
              <WordReveal
                text={`See how ${partner.shortName} connects to the wider ROVEB ecosystem.`}
              />
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="border border-(--primary-green) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-green) transition hover:bg-(--primary-green) hover:text-black"
            >
              Contact Us
            </Link>
            <Link
              href="/projects"
              className="border border-(--primary-blue) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-blue) transition hover:bg-(--primary-blue) hover:text-black"
            >
              View Projects
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

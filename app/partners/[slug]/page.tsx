import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../../components/ScrollReveal";
import WordReveal from "../../../components/WordReveal";
import { getPartner, partners } from "../../../lib/partners";

type PartnerPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return partners.map((partner) => ({ slug: partner.slug }));
}

export default async function PartnerPage({ params }: PartnerPageProps) {
  const { slug } = await params;
  const partner = getPartner(slug);

  if (!partner) {
    notFound();
  }

  return (
    <div className="bg-black text-white">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src={partner.heroImage}
            alt={`${partner.shortName} featured work`}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.78)_45%,rgba(0,0,0,0.42)_100%)]" />
        </div>

        <div className="relative mx-auto grid min-h-[78svh] max-w-7xl gap-10 px-6 py-18 md:px-16 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_320px] lg:items-end">
          <ScrollReveal className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.4em] text-(--primary-blue)">
              {partner.eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-bold uppercase leading-none md:text-6xl lg:text-7xl">
              <WordReveal text={partner.name} />
            </h1>
            <p className="mt-4 text-sm uppercase tracking-[0.28em] text-(--primary-green)">
              {partner.since}
            </p>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
              {partner.headline}
            </p>
          </ScrollReveal>

          <ScrollReveal className="justify-self-start rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:justify-self-end" delay={0.12}>
            <div className="relative aspect-[4/3] w-[min(100%,240px)] overflow-hidden rounded-[1.5rem] bg-white">
              <Image
                src={partner.logo}
                alt={`${partner.shortName} logo`}
                fill
                className="object-contain p-6"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(280px,0.78fr)] lg:gap-16">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              About {partner.shortName}
            </p>
            <h2 className="mt-4 text-3xl font-semibold uppercase md:text-5xl">
              <WordReveal text={partner.summary} />
            </h2>
            <p className="mt-6 max-w-3xl text-sm leading-8 text-white/72 md:text-base">
              {partner.intro}
            </p>
            <p className="mt-6 max-w-3xl text-sm leading-8 text-white/72 md:text-base">
              {partner.impact}
            </p>
          </ScrollReveal>

          <div className="grid gap-4 self-start">
            {partner.highlights.map((item, index) => (
              <ScrollReveal
                key={item.label}
                delay={index * 0.08}
              >
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-(--primary-blue)">
                    {item.label}
                  </p>
                  <p className="mt-3 text-xl font-medium md:text-2xl">
                    {item.value}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-16 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(320px,1.12fr)] lg:items-center">
          <ScrollReveal className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image
              src={partner.heroImage}
              alt={`${partner.shortName} work sample`}
              fill
              className="object-cover"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-green)">
              {partner.servicesTitle}
            </p>
            <h2 className="mt-4 text-3xl font-semibold uppercase md:text-5xl">
              <WordReveal text={`What ${partner.shortName} Delivers`} />
            </h2>
            <div className="mt-8 grid gap-4">
              {partner.services.map((service, index) => (
                <ScrollReveal
                  key={service}
                  delay={index * 0.08}
                >
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/38">
                      0{index + 1}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/74 md:text-base">
                      {service}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16 md:pb-24">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-6 border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.34em] text-(--primary-blue)">
              Continue Exploring
            </p>
            <h2 className="mt-3 text-2xl font-semibold uppercase md:text-4xl">
              <WordReveal text={`See how ${partner.shortName} fits into the wider ROVEB ecosystem.`} />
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
              href="/"
              className="border border-(--primary-blue) px-5 py-3 text-sm uppercase tracking-[0.28em] text-(--primary-blue) transition hover:bg-(--primary-blue) hover:text-black"
            >
              Back Home
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

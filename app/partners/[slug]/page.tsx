import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../../components/ScrollReveal";
import Button, { ArrowIcon } from "../../../components/ui/Button";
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

/** Splits off the end of a headline (its last sentence, or last word) for the serif accent. */
function splitHeadline(headline: string) {
  const sentences = headline.match(/[^.]+\.\s*/g) ?? [headline];
  const tail = sentences.length > 1 ? sentences[sentences.length - 1] : headline.split(" ").pop()!;
  return { lead: headline.slice(0, headline.length - tail.length), tail };
}

export default async function PartnerPage({ params }: PartnerPageProps) {
  const { slug } = await params;
  const partner = getPartner(slug);

  if (!partner) {
    notFound();
  }

  const { lead, tail } = splitHeadline(partner.headline);
  const others = partners.filter((other) => other.slug !== partner.slug);

  return (
    <>
      <section className="relative isolate bg-ink -mt-[4.75rem] overflow-hidden px-6 pb-20 pt-36 md:px-16 md:pb-28 md:pt-44">
        <div className="mx-auto grid max-w-8xl gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-center">
          <div>
            <p className="font-mono text-base tracking-[0.12em]">
              {partner.name}
              <span className="ml-4 font-sans tracking-normal text-white/65">{partner.eyebrow}</span>
            </p>
            <h1 className="mt-8 text-display font-medium">
              {lead}
              <span className="accent text-green">{tail}</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75">{partner.heroLead}</p>
            <div className="mt-10">
              <Button href="/contact">Start a project</Button>
            </div>
          </div>

          {/* The logo files have a black background; "lighten" merges it into the page colour. */}
          <div className="relative order-first aspect-square w-40 overflow-hidden mix-blend-lighten lg:order-none lg:w-full">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              fill
              preload
              sizes="(min-width: 1024px) 28vw, 10rem"
              className="scale-[1.35] object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-paper px-6 py-20 text-ink md:px-16 md:py-28">
        <div className="mx-auto grid max-w-8xl gap-12 md:grid-cols-2 md:gap-20">
          <div className="relative aspect-3/2 overflow-hidden bg-ink/10 md:aspect-auto md:min-h-[28rem]">
            <Image
              src={partner.heroImage}
              alt={`Render for ${partner.name}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:py-6">
            <p className="text-base text-ink/65">{partner.advantageTitle}</p>
            <h2 id="approach-title" className="mt-4 text-display-sm font-medium">
              {partner.focalStatement}
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg md:leading-relaxed">
              {partner.body}
            </p>
          </div>
        </div>
      </section>

      <section aria-label={`${partner.splitLeftTitle} and ${partner.splitRightTitle}`} className="px-6 py-20 md:px-16 md:py-28">
        <div className="mx-auto grid max-w-8xl gap-14 md:grid-cols-2 md:gap-20">
          <SplitList title={partner.splitLeftTitle} items={partner.splitLeftItems} muted />
          <SplitList title={partner.splitRightTitle} items={partner.splitRightItems} />
        </div>
      </section>

      <section aria-labelledby="expertise-title" className="px-6 pb-20 md:px-16 md:pb-32">
        <div className="mx-auto max-w-8xl">
          <h2 id="expertise-title" className="text-display font-medium">
            {partner.expertiseTitle}
          </h2>
          <ul
            className={
              partner.expertiseLayout === "grid"
                ? "mt-12 grid gap-px border border-white/10 bg-white/10 md:mt-16 md:grid-cols-3"
                : "mt-12 border-t border-white/10 md:mt-16"
            }
          >
            {partner.expertise.map((item) =>
              partner.expertiseLayout === "grid" ? (
                <li key={item.title} className="bg-ink p-7 md:p-10">
                  <h3 className="text-display-sm font-medium">{item.title}</h3>
                  <p className="mt-5 text-base leading-relaxed text-white/65">{item.description}</p>
                </li>
              ) : (
                <li key={item.title} className="border-b border-white/10">
                  <ScrollReveal y={16} className="grid gap-4 py-8 md:grid-cols-2 md:gap-20 md:py-10">
                    <h3 className="text-display-sm font-medium">{item.title}</h3>
                    <p className="max-w-xl text-base leading-relaxed text-white/65 md:pt-2">
                      {item.description}
                    </p>
                  </ScrollReveal>
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      {others.map((other) => (
        <Link
          key={other.slug}
          href={other.href}
          className="group block border-t border-white/10 px-6 py-12 transition-colors hover:bg-surface md:px-16 md:py-16"
        >
          <span className="mx-auto flex max-w-8xl items-center justify-between gap-8">
            <span>
              <span className="block text-base text-white/65">{other.eyebrow}</span>
              <span className="mt-2 block font-mono text-3xl tracking-[0.08em] transition-colors group-hover:text-blue md:text-5xl">
                {other.name}
              </span>
            </span>
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-blue group-hover:text-blue">
              <ArrowIcon className="size-5" />
            </span>
          </span>
        </Link>
      ))}
    </>
  );
}

function SplitList({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <div>
      <h2 className={`text-xl font-medium tracking-tight ${muted ? "text-white/65" : "text-blue"}`}>{title}</h2>
      <ul className="mt-6 border-t border-white/10">
        {items.map((item) => (
          <li
            key={item}
            className={`border-b border-white/10 py-5 text-xl tracking-tight md:text-2xl ${muted ? "text-white/60" : "text-white"}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

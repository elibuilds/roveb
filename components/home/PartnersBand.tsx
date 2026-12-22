import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import { ArrowIcon } from "../ui/Button";
import { partners } from "../../lib/partners";

export default function PartnersBand() {
  return (
    <section aria-labelledby="partners-title" className="px-6 pb-24 md:px-16 md:pb-36">
      <div className="mx-auto max-w-8xl">
        <ScrollReveal className="flex items-center justify-between border-t border-white/10 pt-6">
          <h2 id="partners-title" className="eyebrow text-blue">
            Partners
          </h2>
          <p className="eyebrow text-white/50">The wider ROVEB team</p>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {partners.map((partner, index) => (
            <ScrollReveal key={partner.slug} delay={index * 0.08}>
              <Link
                href={partner.href}
                className="group flex h-full items-center gap-5 border border-white/10 bg-surface/60 p-4 transition-colors duration-300 hover:border-blue/50 hover:bg-surface md:gap-7 md:p-5"
              >
                <div className="relative size-24 shrink-0 overflow-hidden bg-black md:size-32">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="8rem"
                    className="scale-[1.9] object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-white/50">{partner.eyebrow}</p>
                  <h3 className="mt-2 font-mono text-xl tracking-[0.12em] md:text-2xl">{partner.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/60">
                    {partner.summary}
                  </p>
                </div>
                <span className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors group-hover:border-blue group-hover:text-blue sm:inline-flex">
                  <ArrowIcon />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

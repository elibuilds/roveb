'use client'

import { usePathname } from "next/navigation";
import Button from "./ui/Button";
import { contactEmail, isActivePath } from "../lib/navigation";

/** The green "Let's talk" band that closes every page except Contact. */
export default function CtaBand() {
  const pathname = usePathname();
  if (isActivePath(pathname, "/contact")) return null;

  return (
    <section
      aria-labelledby="cta-band-title"
      className="relative isolate overflow-hidden bg-green px-6 py-20 text-ink md:px-16 md:py-28"
    >
      {/* Oversized wordmark as a background texture. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.18em] -right-[0.04em] -z-10 select-none text-[34vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.07] md:text-[24vw]"
      >
        ROVEB
      </p>

      <div className="mx-auto flex max-w-8xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow text-ink/60">Start a project</p>
          <h2 id="cta-band-title" className="mt-5 text-display font-medium">
            Let&rsquo;s <span className="accent">talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
            Every standout project starts with a simple conversation. Tell us your
            vision and we will reply personally.
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 md:items-end">
          <Button href="/contact" variant="dark">
            Start a project
          </Button>
          <a
            href={`mailto:${contactEmail}`}
            className="text-sm font-medium underline decoration-ink/30 underline-offset-6 transition-colors hover:decoration-ink"
          >
            {contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}

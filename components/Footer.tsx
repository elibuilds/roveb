import Image from "next/image";
import Link from "next/link";
import CtaBand from "./CtaBand";
import { contactEmail, navLinks, partnerLinks, socialLinks } from "../lib/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <CtaBand />

      <div className="bg-ink px-6 pb-8 pt-16 text-white md:px-16 md:pt-20">
        <div className="mx-auto max-w-8xl">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="max-w-sm">
              <Link href="/" aria-label="ROVEB home" className="inline-block">
                <Image src="/roveb-logo.png" alt="ROVEB" width={140} height={45} />
              </Link>
              <p className="mt-6 text-lg leading-snug text-white/80">
                Building and interior design that creates{" "}
                <span className="accent text-green">lasting impact.</span>
              </p>
            </div>

            <FooterColumn title="Studio">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Partners">
              {partnerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-mono text-xs tracking-[0.18em] transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Connect">
              <li>
                <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-white">
                  {contactEmail}
                </a>
              </li>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </FooterColumn>
          </div>

          <div className="mt-16 flex flex-col-reverse gap-6 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {year} ROVEB. All rights reserved.</p>
            <a
              href="#"
              className="group inline-flex items-center gap-3 text-white/60 transition-colors hover:text-white"
            >
              Back to top
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-green group-hover:text-green">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                  <path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-white/55">{title}</p>
      <ul className="mt-5 space-y-3 text-sm text-white/70">{children}</ul>
    </div>
  );
}

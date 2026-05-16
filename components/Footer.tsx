import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <Image
            src="/roveb.svg"
            alt="Roveb Logo"
            width={130}
            height={100}
          />
          <p className="max-w-md text-sm leading-6 text-zinc-400">
            Architecture, interiors, visualization, and project coordination shaped into one clear studio experience.
          </p>
          <Link
            href="mailto:hello@roveb.com"
            className="w-fit text-sm text-(--primary-green) transition hover:text-white"
          >
            hello@roveb.com
          </Link>
          <p className="text-sm text-zinc-500">
            Copyright {new Date().getFullYear()} Roveb. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm font-medium text-zinc-400">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

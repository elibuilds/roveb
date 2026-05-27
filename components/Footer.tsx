import Link from "next/link";

const studioLinks = [
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const partnerLinks = [
  { href: "/partners/rovebuild", label: "Rovebuild" },
  { href: "/partners/roveblur", label: "Roveblur" },
  { href: "/projects", label: "Featured Work" },
  { href: "/contact", label: "Start a Project" },
];

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://tiktok.com", label: "TikTok" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-white/95 text-black">
      

      <div className="px-6 py-12 md:px-16 md:py-16">
        <div className="mx-auto max-w-8xl">
          <div className="grid gap-20 md:grid-cols-3  ">

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                Studio
              </p>
              <div className="mt-8 grid gap-4 text-sm text-black/72">
                {studioLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-black"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                Partners
              </p>
              <div className="mt-8 grid gap-4 text-sm text-black/72">
                {partnerLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-black"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                Social
              </p>
              <div className="mt-8 grid gap-4 text-sm text-black/72">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-black"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="mailto:hello@roveb.com"
                  className="transition hover:text-black"
                >
                  Email
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col border-t border-black/10 pt-6 text-sm text-black/66 md:flex-row md:items-center md:justify-between">
            <p>&copy; {year} ROVEB</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

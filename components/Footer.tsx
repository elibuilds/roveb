const socialLinks = [
  { href: "https://www.instagram.com/rovebc?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
  { href: "https://www.linkedin.com/company/roveb/", label: "LinkedIn" },
  { href: "mailto:support@rovebs.com", label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-white/95 text-black pt-2">
      

      <div className="px-6 md:px-16 md:py-5">
        <div className="mx-auto max-w-8xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6 items-center">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-black/72 ">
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
              </div>     
            </div>
             <p className=" text-center  text-sm text-black/66">&copy; {year} ROVEB</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

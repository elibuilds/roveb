/** Links shared by the navbar and the footer. */

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const partnerLinks = [
  { href: "/partners/rovebuild", label: "ROVEBUILD" },
  { href: "/partners/roveblur", label: "ROVEBLUR" },
];

export const contactEmail = "support@rovebs.com";

export const socialLinks = [
  {
    href: "https://www.instagram.com/rovebc?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    label: "Instagram",
  },
  { href: "https://www.linkedin.com/company/roveb/", label: "LinkedIn" },
];

/** True when `pathname` is `href` or a page under it ("/projects/x" matches "/projects"). */
export function isActivePath(pathname: string, href: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

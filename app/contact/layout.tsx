import type { ReactNode } from "react";
import { pageMetadata } from "../../lib/site";

// The contact page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell us about your project. Request a design consultation, custom home design, interior renovation, or construction management from ROVEB.",
  path: "/contact/",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}

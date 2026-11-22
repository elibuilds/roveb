import type { Metadata } from "next";

export const siteUrl = "https://rovebs.com";
export const siteName = "ROVEB";
export const siteDescription =
  "Providing architectural and interior design services, construction management, and art/photography.";

/** Used for link previews on pages that don't have their own image. */
export const defaultShareImage = {
  url: "/projects/prampram/IRR.1A.jpg",
  alt: "Prampram Residence render by ROVEB",
};

/** "NGLESHIE-AMANFRO RESIDENCE" -> "Ngleshie-Amanfro Residence" */
export function toTitleCase(text: string) {
  return text.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase());
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/about/" (the site uses trailingSlash: true). */
  path: string;
  image?: { url: string; alt: string };
};

/**
 * Title, description and link-preview tags for one page. Open Graph tags don't
 * inherit the page title in Next.js, so each page sets them all together.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultShareImage,
}: PageMetadataInput): Metadata {
  const shareTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName,
      title: shareTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}

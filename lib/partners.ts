export type Partner = {
  slug: string;
  name: string;
  shortName: string;
  since: string;
  href: string;
  logo: string;
  heroImage: string;
  eyebrow: string;
  headline: string;
  summary: string;
  intro: string;
  impact: string;
  servicesTitle: string;
  services: string[];
  highlights: { label: string; value: string }[];
};

export const partners: Partner[] = [
  {
    slug: "rovebuild",
    name: "ROVEBUILD",
    shortName: "Rovebuild",
    since: "Since 2023",
    href: "/partners/rovebuild",
    logo: "/rovebuild.jpeg",
    heroImage: "/projects/atobiase/residence/BGR 1.jpg",
    eyebrow: "Construction Partner",
    headline: "Construction management that carries design into built reality.",
    summary:
      "ROVEBUILD manages the residential construction process with a focus on coordination, finishing quality, timelines, and budget control.",
    intro:
      "From 2023, ROVEBUILD has managed residential projects that transform how clients live every day. Working alongside design partner ROVEB, its construction managers and technologists help unify design intent with delivery on site.",
    impact:
      "The team handles the work behind the build so clients do not have to chase workers, suppliers, deadlines, sourcing, or finishing details. The goal is to finish on time and within budget while protecting the quality of execution.",
    servicesTitle: "Service Projects",
    services: [
      "Custom homes and renovation",
      "Education projects and schools",
      "Hospitality including hotels, resorts, and restaurants",
    ],
    highlights: [
      { label: "Focus", value: "Residential project delivery" },
      { label: "Strength", value: "Coordination, sourcing, and finishing" },
      { label: "Approach", value: "On time and within budget" },
    ],
  },
  {
    slug: "roveblur",
    name: "ROVEBLUR",
    shortName: "Roveblur",
    since: "Since 2017",
    href: "/partners/roveblur",
    logo: "/roveblur.jpeg",
    heroImage: "/projects/capecoast/Scene 3_effect.png",
    eyebrow: "Visual Studio Partner",
    headline: "Visualization and media crafted to sharpen how ideas are seen.",
    summary:
      "ROVEBLUR is a creative visual studio specializing in animation, photography, and videography for architecture and brand storytelling.",
    intro:
      "Since 2017, ROVEBLUR has operated as a creative visual studio built around animation, photography, and videography. The team focuses on visualization quality and creative excellence across every output.",
    impact:
      "Its process starts by analyzing client needs and goals, then applying world-class creative skill and strategic alliances to deliver visual solutions that strengthen communication, presentation, and impact.",
    servicesTitle: "Visual Services",
    services: [
      "Animation including architectural 3D visualization",
      "Photography across architectural, documentary, events, lifestyle, portraiture, and product work",
      "Videography for architectural, documentary, and product storytelling",
    ],
    highlights: [
      { label: "Focus", value: "Creative visualization" },
      { label: "Strength", value: "Animation, photo, and video" },
      { label: "Approach", value: "Goal-led visual solutions" },
    ],
  },
];

export function getPartner(slug: string) {
  return partners.find((partner) => partner.slug === slug);
}

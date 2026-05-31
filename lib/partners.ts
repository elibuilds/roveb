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
  heroLead: string;
  summary: string;
  intro: string;
  impact: string;
  callout: string;
  advantageTitle: string;
  focalStatement: string;
  body: string;
  splitLeftTitle: string;
  splitLeftItems: string[];
  splitRightTitle: string;
  splitRightItems: string[];
  expertiseTitle: string;
  expertiseLayout: "list" | "grid";
  expertise: { title: string; description: string }[];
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
    heroImage: "/projects/atobiase/RESIDENCE/BGR 1.jpg",
    eyebrow: "Construction Partner",
    headline: "Blueprint to Reality. On Time. Within Budget.",
    heroLead:
      "Since 2023, ROVEBUILD has provided stress-free construction management, executing elite residential and commercial projects while protecting your peace of mind.",
    summary:
      "Stress-free construction management for elite residential and commercial projects.",
    intro:
      "From 2023, ROVEBUILD has managed residential projects that transform how clients live every day. Working alongside design partner ROVEB, its construction managers and technologists help unify design intent with delivery on site.",
    impact:
      "The team handles the work behind the build so clients do not have to chase workers, suppliers, deadlines, sourcing, or finishing details. The goal is to finish on time and within budget while protecting the quality of execution.",
    callout:
      "Zero Hassle. We handle the workers, the sourcing, and the deadlines.",
    advantageTitle: "The Rovebuild Advantage",
    focalStatement:
      "Focus on your daily life. We will handle the dirt, the details, and the delivery.",
    body:
      "You shouldn't have to spend your days chasing laborers, haggling with material suppliers, or stressing over hidden timelines. ROVEBUILD manages every moving part required to turn your design documents into tangible reality. Our experienced construction managers and technologists ensure absolute precision, keeping the build seamless from breaking ground to final key handover.",
    splitLeftTitle: "Client Anxieties",
    splitLeftItems: [
      "Chasing workers",
      "Haggling with suppliers",
      "Missing deadlines",
      "Hidden timelines",
    ],
    splitRightTitle: "ROVEBUILD Relief",
    splitRightItems: [
      "Managed labor coordination",
      "Material sourcing oversight",
      "Timeline protection",
      "Final key handover",
    ],
    expertiseTitle: "Expertise",
    expertiseLayout: "list",
    expertise: [
      {
        title: "Custom Homes & Renovations",
        description:
          "High-finesse residential spaces built to transform daily living.",
      },
      {
        title: "Educational Infrastructure",
        description: "Functional, modern learning environments and schools.",
      },
      {
        title: "Hospitality Developments",
        description:
          "Tailored, high-end builds for hotels, resorts, and restaurants.",
      },
    ],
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
    heroImage:
      "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 3_effect.png",
    eyebrow: "Visual Studio Partner",
    headline: "High-Fidelity Visualization for Visionaries.",
    heroLead:
      "Established in 2017, ROVEBLUR is an elite creative studio specialized in technical animation, documentary capture, and commercial visual solutions.",
    summary:
      "Elite technical animation, documentary capture, and commercial visual solutions.",
    intro:
      "Since 2017, ROVEBLUR has operated as a creative visual studio built around animation, photography, and videography. The team focuses on visualization quality and creative excellence across every output.",
    impact:
      "Its process starts by analyzing client needs and goals, then applying world-class creative skill and strategic alliances to deliver visual solutions that strengthen communication, presentation, and impact.",
    callout:
      "Pure Clarity. Enhancing the quality and function of creativity.",
    advantageTitle: "Our Method",
    focalStatement:
      "We do not just capture imagery, we engineer visual solutions.",
    body:
      "Our aim as a visual team is to amplify your creative intent. We begin by deeply analyzing your structural goals, target audience, and brand needs. By integrating this strategic knowledge with world-class production techniques, we follow a rigorous, coordinated methodology to output pristine digital assets.",
    splitLeftTitle: "Strategic Inputs",
    splitLeftItems: [
      "Structural goals",
      "Target audience",
      "Brand needs",
      "Creative intent",
    ],
    splitRightTitle: "Studio Outputs",
    splitRightItems: [
      "Pristine digital assets",
      "Technical production",
      "Coordinated methodology",
      "Commercial clarity",
    ],
    expertiseTitle: "Capabilities",
    expertiseLayout: "grid",
    expertise: [
      {
        title: "Animation",
        description:
          "Hyper-realistic Architectural 3D Visualizations that bring unbuilt blueprints to life.",
      },
      {
        title: "Photography",
        description:
          "High-end capture across Architectural, Documentary, Event, Lifestyle, Portraiture, and Product fields.",
      },
      {
        title: "Videography",
        description:
          "Cinematic production optimized for Architectural showcases, Documentary storytelling, and Product launches.",
      },
    ],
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

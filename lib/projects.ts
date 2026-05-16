export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectDivision = {
  title: string;
  summary?: string;
  images: ProjectImage[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  intro: string;
  summary: string;
  heroImage: string;
  images: ProjectImage[];
  divisions?: ProjectDivision[];
};

export const projects: Project[] = [
  {
    slug: "prampram-residence",
    title: "PRAMPRAM RESIDENCE",
    category: "Architecture",
    year: "2025",
    location: "PRAMPRAM-ACCRA, GREATER ACCRA REGION",
    intro:
      "A calm residential concept shaped around proportion, natural light, and a strong indoor-outdoor rhythm.",
    summary:
      "This home was developed as a layered family retreat, balancing sculpted massing with warm, livable interiors. The palette stays restrained so the form, texture, and daylight can do the heavy lifting.",
    heroImage: "/projects/prampram/IRR.1A.png",
    images: [
      {
        src: "/projects/prampram/IRR.1A.png",
        alt: "Exterior perspective of Irrua Residence",
        caption: "Front elevation study with a strong horizontal profile.",
      },
      {
        src: "/projects/prampram/IRR.2.png",
        alt: "Interior perspective for Irrua Residence",
        caption: "Interior atmosphere focused on warmth, flow, and comfort.",
      },
      {
        src: "/projects/prampram/IRR.1.png",
        alt: "Material and concept collage for Irrua Residence",
        caption: "Concept collage capturing the project's material direction.",
      },
      {
        src: "/projects/prampram/IRR.3.png",
        alt: "Interior perspective for Irrua Residence",
        caption: "Interior atmosphere focused on warmth, flow, and comfort.",
      },
      {
        src: "/projects/prampram/IRR.4.png",
        alt: "Material and concept collage for Irrua Residence",
        caption: "Concept collage capturing the project's material direction.",
      },
    ],
  },
  {
    slug: "ngleshie-residence",
    title: "NGLESHIE-AMANFRO RESIDENCE AND APARTMENT",
    category: "Interior Design",
    year: "2025",
    location: "NGLESHIE – AMANFRO, ACCRA, GREATER ACCRA REGION ",
    intro:
        "Three storey residence and apartment",
    summary:
      "The interior scheme explores softness against structure, using layered textures and clean lines to give the spaces clarity without losing warmth. Each zone is designed to feel curated yet effortless.",
    heroImage: "/projects/ngleshie/ED 1.jpg",
    images: [
      {
        src: "/projects/ngleshie/ED 1A.jpg",
        alt: "Primary interior image for Irrua Interior",
        caption: "The main living zone anchored by a soft, balanced palette.",
      },
      {
        src: "/projects/ngleshie/ED 2.jpg",
        alt: "Architectural context image for Irrua Interior",
        caption: "Exterior context informing the interior material story.",
      },
      {
        src: "/projects/ngleshie/ED 3.jpg",
        alt: "Collage showing references for Irrua Interior",
        caption: "Reference board showing tone, art, and spatial mood.",
      },
       {
        src: "/projects/ngleshie/ED 3A.jpg",
        alt: "Architectural context image for Irrua Interior",
        caption: "Exterior context informing the interior material story.",
      },
      {
        src: "/projects/ngleshie/ED 4.jpg",
        alt: "Collage showing references for Irrua Interior",
        caption: "Reference board showing tone, art, and spatial mood.",
      },
    ],
  },
  {
    slug: "atobiase-residence",
    title: "ATOBIASE RESIDENCE AND APARTMENT ",
    category: "Concept Development",
    year: "2025",
    location: " ATOBIASE – BOSOMTWE, ASHANTI REGION ",
    intro:
      "A visual study of architectural language, interior emotion, and presentation rhythm across the ROVEB portfolio.",
    summary:
      "This concept set brings together multiple strands of the studio's thinking into one visual narrative. It highlights how imagery, atmosphere, and composition combine to communicate a project's identity.",
    heroImage: "/projects/atobiase/apartments/BGA 1.png",
    divisions: [
      {
        title: "Apartment",
        summary: "A compact multi-unit direction with a sharper urban expression and shared residential rhythm.",
        images: [
          {
            src: "/projects/atobiase/apartments/BGA 1A.png",
            alt: "Project collage of design work",
            caption: "A broad visual snapshot of the studio's design language.",
          },
          {
            src: "/projects/atobiase/apartments/BGA 2.png",
            alt: "Architectural render included in the design collage",
            caption: "Architectural framing used to sharpen the visual sequence.",
          },
          {
            src: "/projects/atobiase/apartments/BGA 3.png",
            alt: "Interior render included in the design collage",
            caption: "Interior richness balancing the broader collage narrative.",
          },
        ],
      },
      {
        title: "Residence",
        summary: "A more private residential scheme shaped around comfort, character, and a calmer domestic feel.",
        images: [
          {
            src: "/projects/atobiase/residence/BGR 1.jpg",
            alt: "Project collage of design work",
            caption: "A broad visual snapshot of the studio's design language.",
          },
          {
            src: "/projects/atobiase/residence/BGR 2.jpg",
            alt: "Architectural render included in the design collage",
            caption: "Architectural framing used to sharpen the visual sequence.",
          },
          {
            src: "/projects/atobiase/residence/BGR 3.jpg",
            alt: "Interior render included in the design collage",
            caption: "Interior richness balancing the broader collage narrative.",
          },
        ],
      },
    ],
    images: [
      {
        src: "/projects/atobiase/apartments/BGA 1A.png",
        alt: "Project collage of design work",
        caption: "A broad visual snapshot of the studio's design language.",
      },
      {
        src: "/projects/atobiase/apartments/BGA 2.png",
        alt: "Architectural render included in the design collage",
        caption: "Architectural framing used to sharpen the visual sequence.",
      },
      {
        src: "/projects/atobiase/apartments/BGA 3.png",
        alt: "Interior render included in the design collage",
        caption: "Interior richness balancing the broader collage narrative.",
      },
       {
        src: "/projects/atobiase/residence/BGR 1.jpg",
        alt: "Project collage of design work",
        caption: "A broad visual snapshot of the studio's design language.",
      },
      {
        src: "/projects/atobiase/residence/BGR 2.jpg",
        alt: "Architectural render included in the design collage",
        caption: "Architectural framing used to sharpen the visual sequence.",
      },
      {
        src: "/projects/atobiase/residence/BGR 3.jpg",
        alt: "Interior render included in the design collage",
        caption: "Interior richness balancing the broader collage narrative.",
      },
    ],
  },
   {
    slug: "ama-moma-residence",
    title: "AMA MOMA RESIDENCE AND APARTMENT",
    category: "Architecture",
    year: "2025",
    location: "AMA MOMA – CAPE COAST, CENTRAL REGION",
    intro:
      "A calm residential concept shaped around proportion, natural light, and a strong indoor-outdoor rhythm.",
    summary:
      "This home was developed as a layered family retreat, balancing sculpted massing with warm, livable interiors. The palette stays restrained so the form, texture, and daylight can do the heavy lifting.",
    heroImage: "/projects/amamoma/ID 1.png",
    images: [
      {
        src: "/projects/amamoma/ID 1.png",
        alt: "Exterior perspective of Irrua Residence",
        caption: "Front elevation study with a strong horizontal profile.",
      },
      {
        src: "/projects/amamoma/ID 2A.png",
        alt: "Interior perspective for Irrua Residence",
        caption: "Interior atmosphere focused on warmth, flow, and comfort.",
      },
      {
        src: "/projects/amamoma/ID 2.png",
        alt: "Material and concept collage for Irrua Residence",
        caption: "Concept collage capturing the project's material direction.",
      },
      {
        src: "/projects/amamoma/ID 3.png",
        alt: "Interior perspective for Irrua Residence",
        caption: "Interior atmosphere focused on warmth, flow, and comfort.",
      },
      {
        src: "/projects/amamoma/ID 3A.png",
        alt: "Material and concept collage for Irrua Residence",
        caption: "Concept collage capturing the project's material direction.",
      },
    ],
  },
  {
    slug: "capecoast-housing",
    title: "CAPE COAST HOSPITAL HOUSING UNITS",
    category: "Interior Design",
    year: "2025",
    location: " CAPE COAST, CENTRAL REGION",
    intro:
        "Three storey residence and apartment",
    summary:
      "The interior scheme explores softness against structure, using layered textures and clean lines to give the spaces clarity without losing warmth. Each zone is designed to feel curated yet effortless.",
    heroImage: "/projects/capecoast/Scene 1_effect.png",
    images: [
      {
        src: "/projects/capecoast/Scene 2.png",
        alt: "Primary interior image for Irrua Interior",
        caption: "The main living zone anchored by a soft, balanced palette.",
      },
      {
        src: "/projects/capecoast/Scene 4.png",
        alt: "Architectural context image for Irrua Interior",
        caption: "Exterior context informing the interior material story.",
      },
      {
        src: "/projects/capecoast/Scene 10_1.png",
        alt: "Collage showing references for Irrua Interior",
        caption: "Reference board showing tone, art, and spatial mood.",
      },
       {
        src: "/projects/capecoast/Scene 13.png",
        alt: "Architectural context image for Irrua Interior",
        caption: "Exterior context informing the interior material story.",
      },
      {
        src: "/projects/capecoast/Scene 12_1.png",
        alt: "Collage showing references for Irrua Interior",
        caption: "Reference board showing tone, art, and spatial mood.",
      },
    ],
  },
  {
    slug: "herman-residence",
    title: "HERMAN RESIDENCE",
    category: "Concept Development",
    year: "2025",
    location: "HERMAN – ATWIMA KWANWOMA – ASHANTI REGION ",
    intro:
      "A visual study of architectural language, interior emotion, and presentation rhythm across the ROVEB portfolio.",
    summary:
      "This concept set brings together multiple strands of the studio's thinking into one visual narrative. It highlights how imagery, atmosphere, and composition combine to communicate a project's identity.",
    heroImage: "/projects/herman/01.jpeg",
    images: [
      {
        src: "/projects/herman/01.jpeg",
        alt: "Project collage of design work",
        caption: "A broad visual snapshot of the studio's design language.",
      },
      {
        src: "/projects/herman/View.2.jpeg",
        alt: "Architectural render included in the design collage",
        caption: "Architectural framing used to sharpen the visual sequence.",
      },
      {
        src: "/projects/herman/View.3.jpeg",
        alt: "Interior render included in the design collage",
        caption: "Interior richness balancing the broader collage narrative.",
      },
       {
        src: "/projects/herman/View.1.png",
        alt: "Project collage of design work",
        caption: "A broad visual snapshot of the studio's design language.",
      },
      {
        src: "/projects/herman/02.jpeg",
        alt: "Architectural render included in the design collage",
        caption: "Architectural framing used to sharpen the visual sequence.",
      },
      {
        src: "/projects/herman/03.jpeg",
        alt: "Interior render included in the design collage",
        caption: "Interior richness balancing the broader collage narrative.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

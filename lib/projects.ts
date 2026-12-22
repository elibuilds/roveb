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

/** What was designed. Drives the filter tabs on the projects page. */
export type ProjectType = "residence" | "apartment" | "housing";

/** `label` is for the filter tabs, `name` for describing a single project. */
export const projectTypes: { id: ProjectType; label: string; name: string }[] = [
  { id: "residence", label: "Residences", name: "Residence" },
  { id: "apartment", label: "Apartments", name: "Apartments" },
  { id: "housing", label: "Housing", name: "Housing" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  types: ProjectType[];
  year: string;
  location: string;
  projectDetail: string;
  intro: string;
  summary: string;
  heroImage: string;
  images: ProjectImage[];
  divisions?: ProjectDivision[];
  /* Optional details. The project page only shows the ones that are filled in. */
  /** Floor area, e.g. "420 sqm". */
  surface?: string;
  status?: "Concept" | "In progress" | "Built";
  services?: string[];
  team?: string[];
  /** A short paragraph on the idea behind the design. */
  concept?: string;
};

const detailCaption = (detail: string) => detail;

export const projects: Project[] = [
   {
    slug: "herman-residence",
    title: "HERMAN RESIDENCE",
    category: "Residential",
    types: ["residence"],
    year: "2025",
    location: "HERMAN-ATWIMA KWANWOMA, ASHANTI REGION",
    projectDetail: "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE",
    intro: "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE",
    summary: "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE",
    heroImage: "/projects/herman/TWO STOREY/01.jpg",
    divisions: [
      {
        title: "SINGLE STOREY RESIDENCE",
        summary: "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE",
        images: [
          "/projects/herman/SINGLE STOREY/View.1.jpg",
          "/projects/herman/SINGLE STOREY/View.1.night.jpg",
          "/projects/herman/SINGLE STOREY/View.2.jpg",
          "/projects/herman/SINGLE STOREY/View.2.night.jpg",
          "/projects/herman/SINGLE STOREY/View.3.jpeg",
        ].map((src, index, all) => ({
          src,
          alt: `Herman Residence single storey render, view ${index + 1} of ${all.length}`,
          caption: detailCaption(
            "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE"
          ),
        })),
      },
      {
        title: "TWO STOREY RESIDENCE",
        summary: "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE",
        images: [
          "/projects/herman/TWO STOREY/01.jpg",
          "/projects/herman/TWO STOREY/02.jpg",
          "/projects/herman/TWO STOREY/03.jpg",
          "/projects/herman/TWO STOREY/04.jpg",
          "/projects/herman/TWO STOREY/04.1.jpg",
          "/projects/herman/TWO STOREY/04night.jpg",
        ].map((src, index, all) => ({
          src,
          alt: `Herman Residence two storey render, view ${index + 1} of ${all.length}`,
          caption: detailCaption(
            "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE"
          ),
        })),
      }
    ],
    images: [
      "/projects/herman/TWO STOREY/01.jpg",
      "/projects/herman/SINGLE STOREY/View.2.jpg",
      "/projects/herman/SINGLE STOREY/View.3.jpeg",
      "/projects/herman/SINGLE STOREY/View.1.jpg",
      "/projects/herman/TWO STOREY/02.jpg",
      "/projects/herman/TWO STOREY/03.jpg",
    ].map((src, index, all) => ({
      src,
      alt: `Herman Residence render, view ${index + 1} of ${all.length}`,
      caption: detailCaption(
        "ONE STOREY RESIDENCE | FIVE BEDROOMS ENSUITE RESIDENCE"
      ),
    })),
  },
   {
    slug: "capecoast-housing",
    title: "CAPE COAST HOSPITAL HOUSING UNIT",
    category: "Residential",
    types: ["housing"],
    year: "2025",
    location: "CAPE COAST, CENTRAL REGION",
    projectDetail:
      "THREE STOREY [32 UNITS - 1 BEDROOM] | THREE STOREY [16 UNITS - 2 BEDROOMS] | THREE STOREY [16 UNITS - 3 BEDROOMS]",
    intro:
      "THREE STOREY [32 UNITS - 1 BEDROOM] | THREE STOREY [16 UNITS - 2 BEDROOMS] | THREE STOREY [16 UNITS - 3 BEDROOMS]",
    summary:
      "THREE STOREY [32 UNITS - 1 BEDROOM] | THREE STOREY [16 UNITS - 2 BEDROOMS] | THREE STOREY [16 UNITS - 3 BEDROOMS]",
    heroImage:
      "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 1_effect.jpg",
    divisions: [
      {
        title: "1 Bedroom Units",
        summary: "THREE STOREY [32 UNITS - 1 BEDROOM]",
        images: [
          "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 1_effect.jpg",
          "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 2.jpg",
           "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 11.jpg"
        ].map((src, index, all) => ({
          src,
          alt: `Cape Coast Hospital Housing Unit one bedroom render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("THREE STOREY [32 UNITS - 1 BEDROOM]"),
        })),
      },
      {
        title: "2 Bedroom Units",
        summary: "THREE STOREY [16 UNITS - 2 BEDROOMS]",
        images: [
          "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 3_effect.jpg",
          "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 4.jpg",
          "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 12.jpg"
        ].map((src, index, all) => ({
          src,
          alt: `Cape Coast Hospital Housing Unit two bedroom render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("THREE STOREY [16 UNITS - 2 BEDROOMS]"),
        })),
      },
      {
        title: "3 Bedroom Units",
        summary: "THREE STOREY [16 UNITS - 3 BEDROOMS]",
        images: [
          "/projects/capecoast/HOUSING UNITS/03. THREE BEDROOM UNIT/Scene 5_effect.jpg",
        ].map((src, index, all) => ({
          src,
          alt: `Cape Coast Hospital Housing Unit three bedroom render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("THREE STOREY [16 UNITS - 3 BEDROOMS]"),
        })),
      },
      {
        title: "Sport Facility",
        summary: "Cape Coast Hospital Sport Facility",
        images: [
          "/projects/capecoast/SPORT FACILITY/Scene 12_1.jpg",
          "/projects/capecoast/SPORT FACILITY/Scene 11_1.jpg",
          "/projects/capecoast/SPORT FACILITY/Scene 10_1.jpg",  
        ].map((src, index, all) => ({
          src,
          alt: `Cape Coast Hospital Sport Facility render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("Cape Coast Hospital Sport Facility"),
        })),
      }, 
    ],
    images: [
      "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 2.jpg",
      "/projects/capecoast/HOUSING UNITS/01. ONE BEDROOM UNIT/Scene 11.jpg",
      "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 3_effect.jpg",
      "/projects/capecoast/HOUSING UNITS/02. TWO BEDROOM UNIT/Scene 4.jpg",
      "/projects/capecoast/HOUSING UNITS/03. THREE BEDROOM UNIT/Scene 5_effect.jpg",
      "/projects/capecoast/SPORT FACILITY/Scene 12_1.jpg",
    ].map((src, index, all) => ({
      src,
      alt: `Cape Coast Hospital Housing Unit render, view ${index + 1} of ${all.length}`,
      caption: detailCaption(
        "THREE STOREY [32 UNITS - 1 BEDROOM] | THREE STOREY [16 UNITS - 2 BEDROOMS] | THREE STOREY [16 UNITS - 3 BEDROOMS]"
      ),
    })),
  },
   {
    slug: "ama-moma-residence",
    title: "AMA MOMA RESIDENCE AND APARTMENT",
    category: "Residential",
    types: ["residence", "apartment"],
    year: "2025",
    location: "AMA MOMA-CAPE COAST, CENTRAL REGION",
    projectDetail: "TWO STOREY RESIDENCE AND APARTMENT",
    intro: "TWO STOREY RESIDENCE AND APARTMENT",
    summary: "TWO STOREY RESIDENCE AND APARTMENT",
    heroImage: "/projects/amamoma/ID 1.jpg",
    images: [
      "/projects/amamoma/ID 1.jpg",
      "/projects/amamoma/ID 2A.jpg",
      "/projects/amamoma/ID 2.jpg",
      "/projects/amamoma/ID 3.jpg",
      "/projects/amamoma/ID 3A.jpg",
      "/projects/amamoma/ID 4.jpg"
    ].map((src, index, all) => ({
      src,
      alt: `Ama Moma Residence and Apartment render, view ${index + 1} of ${all.length}`,
      caption: detailCaption("TWO STOREY RESIDENCE AND APARTMENT"),
    })),
  },
  {
    slug: "atobiase-residence",
    title: "ATOBIASE RESIDENCE AND APARTMENT",
    category: "Residential",
    types: ["residence", "apartment"],
    year: "2025",
    location: "ATOBIASE-BOSOMTWE, ASHANTI REGION",
    projectDetail: "THREE STOREY RESIDENCE AND APARTMENT",
    intro: "THREE STOREY RESIDENCE AND APARTMENT",
    summary: "THREE STOREY RESIDENCE AND APARTMENT",
    heroImage: "/projects/atobiase/APARTMENT/BGA 1.jpg",
    divisions: [
      {
        title: "Apartment",
        summary: "THREE STOREY APARTMENT",
        images: [
          "/projects/atobiase/APARTMENT/BGA 1.jpg",
          "/projects/atobiase/APARTMENT/BGA 1A.jpg",
          "/projects/atobiase/APARTMENT/BGA 2.jpg",
          "/projects/atobiase/APARTMENT/BGA 3.jpg",
          "/projects/atobiase/APARTMENT/BGA 3.1.jpg",
        ].map((src, index, all) => ({
          src,
          alt: `Atobiase Apartment render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("THREE STOREY APARTMENT"),
        })),
      },
      {
        title: "Residence",
        summary: "THREE STOREY RESIDENCE",
        images: [
          "/projects/atobiase/RESIDENCE/BGR 1.jpg",
          "/projects/atobiase/RESIDENCE/BGR 2.jpg",
          "/projects/atobiase/RESIDENCE/BGR 2A.jpg",
          "/projects/atobiase/RESIDENCE/BGR 3.jpg",
        ].map((src, index, all) => ({
          src,
          alt: `Atobiase Residence render, view ${index + 1} of ${all.length}`,
          caption: detailCaption("THREE STOREY RESIDENCE"),
        })),
      },
    ],
    images: [
      "/projects/atobiase/APARTMENT/BGA 1A.jpg",
      "/projects/atobiase/APARTMENT/BGA 2.jpg",
      "/projects/atobiase/APARTMENT/BGA 3.jpg",
      "/projects/atobiase/APARTMENT/BGA 3.1.jpg",
      "/projects/atobiase/RESIDENCE/BGR 1.jpg",
      "/projects/atobiase/RESIDENCE/BGR 2.jpg",
      "/projects/atobiase/RESIDENCE/BGR 3.jpg",
    ].map((src, index, all) => ({
      src,
      alt: `Atobiase Residence and Apartment render, view ${index + 1} of ${all.length}`,
      caption: detailCaption("THREE STOREY RESIDENCE AND APARTMENT"),
    })),
  },
   {
    slug: "ngleshie-residence",
    title: "NGLESHIE-AMANFRO RESIDENCE AND APARTMENT",
    category: "Residential",
    types: ["residence", "apartment"],
    year: "2025",
    location: "NGLESHIE-AMANFRO, ACCRA, GREATER ACCRA REGION",
    projectDetail:
      "THREE BEDROOM ENSUITE RESIDENCE | THREE STOREY APARTMENT",
    intro: "THREE BEDROOM ENSUITE RESIDENCE | THREE STOREY APARTMENT",
    summary: "THREE BEDROOM ENSUITE RESIDENCE | THREE STOREY APARTMENT",
    heroImage: "/projects/ngleshie/ED 1A.jpg",
    images: [
      "/projects/ngleshie/ED 1A.jpg",
      "/projects/ngleshie/ED 1B.jpg",
      "/projects/ngleshie/ED 3A.jpg",
      "/projects/ngleshie/ED 3B.jpg",
    ].map((src, index, all) => ({
      src,
      alt: `Ngleshie-Amanfro Residence and Apartment render, view ${index + 1} of ${all.length}`,
      caption: detailCaption(
        "THREE BEDROOM ENSUITE RESIDENCE | THREE STOREY APARTMENT"
      ),
    })),
  },
  {
    slug: "prampram-residence",
    title: "PRAMPRAM RESIDENCE",
    category: "Residential",
    types: ["residence"],
    year: "2025",
    location: "PRAMPRAM-ACCRA, GREATER ACCRA REGION",
    projectDetail: "THREE BEDROOM ENSUITE RESIDENCE",
    intro: "THREE BEDROOM ENSUITE RESIDENCE",
    summary: "THREE BEDROOM ENSUITE RESIDENCE",
    heroImage: "/projects/prampram/IRR.1A.jpg",
    images: [
      "/projects/prampram/IRR.1A.jpg",
      "/projects/prampram/IRR.2.jpg",
      "/projects/prampram/IRR.1.jpg",
    ].map((src, index, all) => ({
      src,
      alt: `Prampram Residence render, view ${index + 1} of ${all.length}`,
      caption: detailCaption("THREE BEDROOM ENSUITE RESIDENCE"),
    })),
  },
 
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping back to the first. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** Other projects, those sharing the most building types first. Leaves out the next project. */
export function getSimilarProjects(project: Project, count = 3) {
  const next = getNextProject(project.slug);
  const shared = (other: Project) =>
    other.types.filter((type) => project.types.includes(type)).length;

  return projects
    .filter((other) => other.slug !== project.slug && other.slug !== next.slug)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, count);
}

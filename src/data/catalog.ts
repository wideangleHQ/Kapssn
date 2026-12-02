export type Category = {
  slug: string;
  title: string;
  blurb: string;
  tag: string;
  tone: PlaceholderTone;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  blurb: string;
  /** 2–3 short highlights, restating the catalogue description only. Replace with brochure-verified features. */
  features: string[];
  tone: PlaceholderTone;
};

export type Solution = {
  slug: string;
  title: string;
  need: string;
  outcome: string;
  components: string[];
  tone: PlaceholderTone;
};

export type PlaceholderTone =
  | "classroom"
  | "signage"
  | "laboratory"
  | "podium"
  | "paging"
  | "board"
  | "hygiene"
  | "projector"
  | "panel";

export const categories: Category[] = [
  { slug: "paging-pa", title: "Smart Paging & PA Systems", tag: "Communication", tone: "paging",
    blurb: "Centralised announcements, bells and classroom audio across a campus." },
  { slug: "digital-signage", title: "Digital Signage", tag: "Display", tone: "signage",
    blurb: "Corridor, reception and lobby displays for schedules, notices and brand visibility." },
  { slug: "interactive-flat-panels", title: "Interactive Flat Panels", tag: "Classroom", tone: "panel",
    blurb: "Touch-enabled teaching panels for interactive, media-rich lessons." },
  { slug: "digital-boards", title: "Digital Boards", tag: "Classroom", tone: "board",
    blurb: "Digitally enabled boards for hybrid teaching and note capture." },
  { slug: "writing-boards", title: "Writing Boards", tag: "Classroom", tone: "board",
    blurb: "Magnetic, ceramic and standard writing surfaces built for daily use." },
  { slug: "premium-boards", title: "Premium Boards", tag: "Classroom", tone: "board",
    blurb: "Higher-grade writing boards for boardrooms, labs and demonstration halls." },
  { slug: "podium-stands", title: "Podium Stands", tag: "Presentation", tone: "podium",
    blurb: "Lecterns and digital podiums for assembly halls, seminars and conference rooms." },
  { slug: "projectors-ops", title: "Projectors & OPS PCs", tag: "Classroom", tone: "projector",
    blurb: "Classroom projection and OPS computing modules for interactive displays." },
  { slug: "full-labs", title: "Full Laboratories", tag: "Laboratory", tone: "laboratory",
    blurb: "Equipped physics, chemistry and biology labs for secondary and higher education." },
  { slug: "composite-labs", title: "Composite Laboratories", tag: "Laboratory", tone: "laboratory",
    blurb: "Combined-discipline laboratories for institutions with shared science spaces." },
  { slug: "hygiene", title: "Sanitary Incinerators & Vending", tag: "Campus hygiene", tone: "hygiene",
    blurb: "Sanitary napkin vending machines and incinerators for campus washrooms." },
  { slug: "custom", title: "Customised Educational Products", tag: "Bespoke", tone: "classroom",
    blurb: "Institutional requirements that do not fit a standard catalogue item." },
];

export const featuredProducts: Product[] = [
  {
    slug: "classroom-speaker-bs-51s",
    name: "Class-Room Speaker BS-51S",
    category: "Smart Paging & PA Systems",
    categorySlug: "paging-pa",
    blurb: "Wall-mounted classroom speaker for centralised announcements and bells.",
    features: ["Wall-mounted", "Centralised announcements", "Bell playback"],
    tone: "paging",
  },
  {
    slug: "touch-talk-back-console-hw-105",
    name: "Touch Talk Back Console HW-105",
    category: "Smart Paging & PA Systems",
    categorySlug: "paging-pa",
    blurb: "Touch-driven console for two-way classroom-to-office communication.",
    features: ["Touch-driven control", "Two-way communication", "Classroom to office"],
    tone: "paging",
  },
  {
    slug: "foldable-video-wall",
    name: "Foldable Video Wall",
    category: "Digital Signage",
    categorySlug: "digital-signage",
    blurb: "Modular video wall for auditoriums, atriums and large event spaces.",
    features: ["Modular video wall", "Auditoriums and atriums", "Large event spaces"],
    tone: "signage",
  },
  {
    slug: "ultra-wide-display",
    name: "Ultra Wide Display",
    category: "Digital Signage",
    categorySlug: "digital-signage",
    blurb: "Extended-format display for corridors, reception and information walls.",
    features: ["Extended-format display", "Corridors and reception", "Information walls"],
    tone: "signage",
  },
  {
    slug: "interactive-flat-panel",
    name: "Interactive Flat Panel",
    category: "Interactive Flat Panels",
    categorySlug: "interactive-flat-panels",
    blurb: "Touch panel built around classroom teaching and collaborative lessons.",
    features: ["Touch panel", "Classroom teaching", "Collaborative lessons"],
    tone: "panel",
  },
  {
    slug: "digital-board",
    name: "Digital Board",
    category: "Digital Boards",
    categorySlug: "digital-boards",
    blurb: "Digitally enabled board for hybrid teaching and lesson capture.",
    features: ["Digitally enabled", "Hybrid teaching", "Lesson capture"],
    tone: "board",
  },
  {
    slug: "ceramic-magnetic-board",
    name: "Ceramic Magnetic Board",
    category: "Writing Boards",
    categorySlug: "writing-boards",
    blurb: "Durable ceramic writing surface designed for high-use classrooms.",
    features: ["Ceramic writing surface", "Magnetic board", "Built for high-use classrooms"],
    tone: "board",
  },
  {
    slug: "digital-podium",
    name: "Digital Podium",
    category: "Podium Stands",
    categorySlug: "podium-stands",
    blurb: "Integrated lectern with built-in presentation, display and audio controls.",
    features: ["Integrated lectern", "Presentation controls", "Display and audio controls"],
    tone: "podium",
  },
  {
    slug: "physics-lab",
    name: "Physics Lab",
    category: "Full Laboratories",
    categorySlug: "full-labs",
    blurb: "Equipment, furniture and consumables for a school or college physics lab.",
    features: ["Equipment", "Furniture", "Consumables"],
    tone: "laboratory",
  },
  {
    slug: "chemistry-lab",
    name: "Chemistry Lab",
    category: "Full Laboratories",
    categorySlug: "full-labs",
    blurb: "Fume hoods, benches, glassware and chemicals for chemistry instruction.",
    features: ["Fume hoods and benches", "Glassware", "Chemicals"],
    tone: "laboratory",
  },
  {
    slug: "biology-lab",
    name: "Biology Lab",
    category: "Full Laboratories",
    categorySlug: "full-labs",
    blurb: "Microscopy, specimens and workstations suited to biology curricula.",
    features: ["Microscopy", "Specimens", "Workstations"],
    tone: "laboratory",
  },
  {
    slug: "composite-laboratory",
    name: "Composite Laboratory",
    category: "Composite Laboratories",
    categorySlug: "composite-labs",
    blurb: "Shared laboratory set-up covering multiple science disciplines.",
    features: ["Shared laboratory set-up", "Multiple science disciplines"],
    tone: "laboratory",
  },
];

export const solutions: Solution[] = [
  {
    slug: "smart-classroom",
    title: "Smart Classroom Solutions",
    need: "Teachers need interactive, media-ready classrooms that work on day one.",
    outcome:
      "An integrated teaching environment across display, compute and audio — set up for daily academic use.",
    components: ["Interactive Flat Panels", "Digital Boards", "Projectors", "OPS PCs", "Classroom PA"],
    tone: "classroom",
  },
  {
    slug: "communication-paging",
    title: "Institutional Communication Systems",
    need: "Administration needs reliable campus-wide announcements, bells and two-way audio.",
    outcome:
      "A central paging system that reaches every classroom, corridor and assembly area.",
    components: ["Smart Paging Systems", "Digital Bell Systems", "Classroom Speakers", "Talk Back Consoles"],
    tone: "paging",
  },
  {
    slug: "laboratories",
    title: "Laboratory Infrastructure",
    need: "Science departments need safe, well-equipped labs that match the curriculum.",
    outcome:
      "Fully equipped physics, chemistry, biology or composite labs delivered as a single scope of work.",
    components: ["Physics Lab", "Chemistry Lab", "Biology Lab", "Composite Laboratory"],
    tone: "laboratory",
  },
  {
    slug: "display-presentation",
    title: "Presentation & Collaboration Spaces",
    need: "Institutions want clear information displays and strong presentation spaces.",
    outcome:
      "Signage, video walls and digital podiums coordinated across reception, auditorium and lecture halls.",
    components: ["Digital Signage", "Video Walls", "Ultra Wide Displays", "Digital Podiums"],
    tone: "signage",
  },
  {
    slug: "campus-hygiene",
    title: "Campus Hygiene Solutions",
    need: "Schools need dependable, dignified sanitary infrastructure in washrooms.",
    outcome:
      "Sanitary napkin vending machines paired with incinerators for safe, discreet disposal.",
    components: ["Sanitary Vending Machines", "Sanitary Incinerators"],
    tone: "hygiene",
  },
];

export const whyKapssn = [
  {
    title: "Consolidated procurement",
    body:
      "One partner for products across classroom, signage, laboratories, paging and campus hygiene — instead of coordinating separate vendors.",
  },
  {
    title: "Broad educational product range",
    body:
      "Hardware and institutional solutions grouped by how schools and colleges actually use them.",
  },
  {
    title: "Dedicated support manager",
    body:
      "A named point of contact for your institution during discovery, planning and after installation.",
  },
  {
    title: "Professional installation",
    body:
      "Installation handled through established partners, coordinated as part of the procurement scope.",
  },
  {
    title: "Hardware AMC",
    body:
      "Annual maintenance contracts available for supplied hardware — scope and coverage confirmed per institution.",
  },
  {
    title: "Made in India focus",
    body:
      "A stated preference, wherever practical, for products made in India.",
  },
];

export const services = [
  {
    title: "Hardware AMC",
    blurb: "Annual maintenance contracts for supplied hardware. Scope is confirmed per institution.",
  },
  {
    title: "Product installation",
    blurb: "Installation carried out through professional partners as part of the delivered scope.",
  },
  {
    title: "Technical assistance",
    blurb: "Help with configuration, usage and routine issues on supplied products.",
  },
  {
    title: "Dedicated support manager",
    blurb: "A single point of contact that stays with the institution across requirements.",
  },
];

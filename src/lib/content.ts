// All facts and copy sourced from dhmuae.com.
const SITE = "https://dhmuae.com";

export const nav = [
  { label: "Project", href: "#project" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Practice", href: "#practice" },
  { label: "Contact", href: "#contact" },
];

export const facts = [
  ["Client", "Residential"],
  ["Location", "UAE"],
  ["Size", "8,900 sq ft"],
  ["Scope", "Full concept design"],
  ["Year", "2020"],
] as const;

export const scenes = [
  { name: "Entrance", src: "/img/entrance.webp", alt: "Marble entrance hall with a staircase and a ribbon chandelier" },
  { name: "Living room", src: "/img/living.webp", alt: "Ground-floor living room with curved ceiling and sculptural lights" },
  { name: "Master suite", src: "/img/suite.webp", alt: "Double-height master suite with a seating area" },
];

export const lattice = [
  { src: "/img/facade-garden.webp", alt: "P156R garden facade with lit lattice screens", pos: "72% 45%" },
  { src: "/img/bedroom.webp", alt: "Master bedroom with sculpted wall relief", pos: "42% 50%" },
  { src: "/img/facade-side.webp", alt: "P156R side elevation with bronze lines of light", pos: "40% 40%" },
  { src: "/img/pool.webp", alt: "Pool deck beside the lattice facade", pos: "35% 50%" },
];

export const services = [
  { name: "Architecture", text: "Concept, exterior and interior architecture, with detailed floor plans and elevations.", src: "/img/p112r-street.webp" },
  { name: "Interiors", text: "Space planning, 3D visualization, materials selection and bespoke furniture sourcing.", src: "/img/bath.webp" },
  { name: "Landscape", text: "Site analysis, conceptual design and design development through to construction documents.", src: "/img/pool.webp" },
  { name: "Management", text: "Planning, construction, monitoring and control, through to completion and handover.", src: "/img/lobby.webp" },
].map((s) => ({ ...s, href: `${SITE}/services` }));

export const work = [
  { code: "P112R", type: "Residential, 2023", scope: "Full concept design", src: "/img/p112r.webp", alt: "P112R villa with arched colonnade and pool", href: `${SITE}/project/p112r` },
  { code: "P119R", type: "Residential, 2021", scope: "Interior concept design", src: "/img/p119r.webp", alt: "P119R dining room with green chairs", href: `${SITE}/project/p119r` },
  { code: "P135C", type: "Commercial, 2021", scope: "Interior concept design", src: "/img/p135c.webp", alt: "P135C car showroom with sculptural ceiling light", href: `${SITE}/project/p135c` },
];
export const allWork = `${SITE}/projects`;

export const clients = ["Government of Dubai", "Dubai Police", "Hilton", "Emaar", "Damac", "Marriott", "Rotana", "Kempinski Hotels", "Christie’s", "Nakheel", "Mercure Hotels", "Al Fardan"];

export const journal = [
  { title: "Why landscape design is essential for your Dubai property", date: "January 14, 2025", href: `${SITE}/blogs/why-landscape-design-is-essential-for-your-dubai-property` },
  { title: "Why every home needs a professional interior design portfolio", date: "January 14, 2025", href: `${SITE}/blogs/why-every-home-needs-a-professional-interior-design-portfolio` },
  { title: "Top 5 trends in commercial interior design for 2025", date: "December 30, 2024", href: `${SITE}/blogs/top-5-trends-in-commercial-interior-design-for-2025` },
];

export const offices: { city: string; lines: string[]; phone?: string; tel?: string }[] = [
  { city: "Dubai", lines: ["Office 107, Bldg. 1B", "Dubai Design District"], phone: "+971 4 553 9388", tel: "+97145539388" },
  { city: "Hamburg", lines: ["Germany"], phone: "+49 176 73758869", tel: "+4917673758869" },
  { city: "Accra", lines: ["Ghana"] },
];
export const email = "info@dhmuae.com";
export const socials = [
  ["Instagram", "https://www.instagram.com/designhausmedy"],
  ["LinkedIn", "https://www.linkedin.com/company/design-haus-medy"],
  ["Facebook", "https://www.facebook.com/dhmuae/"],
  ["TikTok", "https://www.tiktok.com/@designhausmedy"],
] as const;

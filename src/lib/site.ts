import projectData from "@/data/projects.json";
import articleData from "@/data/articles.json";

export type ProjectImage = { src: string; w: number; h: number };
export type Project = {
  code: string; slug: string; old: string; year: number; scope: string;
  type: string; country: string; overview: string; body: string[]; images: ProjectImage[];
};
export type Article = { slug: string; title: string; intro: string; blocks: { type: string; text: string }[] };

export const projects: Project[] = [...(projectData as Project[])].sort((a, b) => b.year - a.year || a.code.localeCompare(b.code));
export const articles: Article[] = articleData;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function mustProject(slug: string): Project {
  const p = getProject(slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
}

const places: Record<string, string> = { UAE: "the UAE", Maldives: "the Maldives" };
export function imageAlt(p: Project, n = 1): string {
  return `${p.code}, ${p.type.toLowerCase()} project in ${places[p.country] ?? p.country}, view ${n}`;
}

// Articles are illustrated only with DHM project images.
const articleCovers = ["p107c", "p109r", "p105r", "p101r", "p156r", "p570h", "p102r", "p135c", "p103r", "p116r", "p119r"];
export function articleCover(a: Article): Project {
  return mustProject(articleCovers[articles.findIndex((x) => x.slug === a.slug) % articleCovers.length]);
}

export const site = {
  name: "Design Haus Medy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dhmuae.com",
  email: "info@dhmuae.com",
  description: "Design Haus Medy is an architecture, interior and landscape design studio in Dubai, with offices in Hamburg and Accra.",
};

export const socials = [
  { href: "https://www.instagram.com/designhausmedy", label: "Instagram" },
  { href: "https://www.linkedin.com/company/design-haus-medy", label: "LinkedIn" },
  { href: "https://www.tiktok.com/@designhausmedy", label: "TikTok" },
  { href: "https://www.facebook.com/dhmuae/", label: "Facebook" },
];

export const offices: { city: string; address: string; phones: string[] }[] = [
  { city: "Dubai", address: "Dubai Design District, Building 1B, Office 107", phones: ["+971 4 553 9388", "+971 58 104 3868"] },
  { city: "Hamburg", address: "Germany", phones: ["+49 176 73758869"] },
  { city: "Accra", address: "Ghana", phones: [] },
];

// Only names that appear on both client lists of the previous site.
export const clients = ["Government of Dubai", "Dubai Police", "Emaar", "DAMAC", "DFM", "Hilton", "Marriott", "Kempinski Hotels", "Rotana", "Mercure Hotels", "V Hotel", "the niu", "Al Fardan", "Christie’s"];

export type Service = { id: string; name: string; image: string; view: number; text: string; steps: string[]; related: string[] };
export const services: Service[] = [
  {
    id: "architecture", name: "Architecture design", image: "p112r", view: 0,
    text: "We identify your space needs, analyze the site and set out a clear plan for every stage. Our architects develop the design concept, from interior architecture to the exterior, with detailed floor plans and elevations.",
    steps: ["Pre-design and research", "Schematic design", "Design development", "Construction documentation", "Consultant coordination"],
    related: ["p112r", "p156r"],
  },
  {
    id: "interiors", name: "Interior design and renovation", image: "p101r", view: 3,
    text: "For a new project or an existing interior: consulting, initial drawings, space planning, 3D visualization, conceptual budgeting, materials selection, bespoke furniture sourcing, supervision and realization.",
    steps: ["Initial consultation", "Briefing", "Concept development", "Design development", "Implementation planning"],
    related: ["p104r", "p108c"],
  },
  {
    id: "landscape", name: "Landscape design", image: "p590h", view: 0,
    text: "Our landscape designers prepare original concepts for your property and work until the project meets your objectives.",
    steps: ["Site analysis", "Conceptual design", "Design development", "Construction documentation", "Implementation planning"],
    related: ["p112r", "p550h"],
  },
  {
    id: "management", name: "Project management", image: "p109r", view: 0,
    text: "We prepare construction documentation, obtain the permits, oversee the construction or renovation, visit the site regularly and coordinate contractors and suppliers through to final inspection.",
    steps: ["Initiation and planning", "Design and development", "Execution and construction", "Monitoring and control", "Completion and handover"],
    related: ["p109r", "p105r"],
  },
];

export const designProcess = [
  { name: "Consultation and discovery", text: "We meet you to understand your vision, analyze the site, and define scope, budget and timeline." },
  { name: "Concept and idea", text: "We draw first concepts, mood boards and preliminary plans, then refine them with your feedback." },
  { name: "Design development", text: "We detail the architecture, interiors and landscape, and select materials, finishes and fixtures." },
  { name: "Project management", text: "We secure permits, oversee construction and complete the final inspection." },
];

export const team = [
  ["Medy Navani", "CEO and Founder"], ["Khalil A.", "Co-Founder"], ["Lobaba S.", "Head of Design"],
  ["Sanaz B.", "Architect, Interior Designer"], ["Jecita J.", "Interior Designer"], ["Joanne S.", "Interior Designer"],
  ["Sarah S.", "Interior Designer, Marketing"], ["Khatab M.", "Development Manager"], ["Ahmed H.", "Projects Coordinator"],
  ["Flavjo L.", "Communication Manager"], ["Elisse L.", "Brand Ambassador"],
];

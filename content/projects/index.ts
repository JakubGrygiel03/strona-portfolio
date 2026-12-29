import { grygielGitara } from "@/content/projects/grygiel-gitara";
import { salonFryzjerski } from "@/content/projects/salon-fryzjerski";
import { theMedievals } from "@/content/projects/the-medievals";
import { trzyWiatry } from "@/content/projects/trzy-wiatry";
import { weddingPlatform } from "@/content/projects/wedding-platform";
import { dominikKisiel } from "@/content/projects/dominik-kisiel";
import { ordononet } from "@/content/projects/ordononet";
import { wowash } from "@/content/projects/wowash";
import type { Project } from "@/types/project";

// Kolejność: ranking wyglądu z 29.12.2026, najlepsze pierwsze.
const projects: Project[] = [
  dominikKisiel,
  trzyWiatry,
  theMedievals,
  salonFryzjerski,
  ordononet,
  grygielGitara,
  weddingPlatform,
  wowash,
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): Project[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));
}

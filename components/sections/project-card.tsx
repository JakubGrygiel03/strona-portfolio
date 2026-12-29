import Link from "next/link";
import { DeviceShowcase } from "@/components/sections/device-showcase";
import { TiltSurface } from "@/components/motion/tilt-surface";
import { categoryLabels, stageLabels, type Project } from "@/types/project";

export function ProjectCard({
  project,
  featured = false,
  revealDelay,
}: {
  project: Project;
  featured?: boolean;
  revealDelay?: number;
}) {
  return (
    <TiltSurface
      className={featured ? "rounded-2xl md:col-span-2" : "rounded-2xl"}
      frameClassName="project-card-frame border-2 border-[#8a8a8a] bg-surface shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:border-cobalt hover:shadow-[0_24px_50px_-28px_rgba(27,67,50,0.45)]"
      revealDelay={revealDelay}
    >
    <article className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-surface p-5">
      <Link
        href={`/case-study/${project.slug}`}
        aria-label={`Przeczytaj historię: ${project.title}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
      />
      <div className="-mx-2.5 -mt-2.5 rounded-xl bg-obsidian p-3">
        <DeviceShowcase desktop={project.cover} mobile={project.coverMobile} alt={`${project.title}, widok strony`} />
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs font-medium tracking-[0.04em] text-muted uppercase">
          {project.eyebrow ?? categoryLabels[project.category]} · {stageLabels[project.stage]}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-heading">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {project.client} · {project.year}
        </p>
        <p className="mt-3 text-sm leading-6 text-body">{project.summary}</p>
        {project.benefits?.length ? (
          <ul className="mt-4 space-y-2 border-t border-line pt-4">
            {project.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2.5 text-sm font-medium leading-5 text-heading">
                <span aria-hidden="true" className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-cobalt" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 border-t border-line pt-4 text-sm font-medium text-heading">{project.highlightMetric}</p>
        )}
        <p className="mt-3 text-xs leading-5 text-muted">{(project.technologies ?? []).join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-4 pt-5 text-sm font-medium">
          <span className="text-cobalt">Przeczytaj historię</span>
          {project.siteUrl ? (
            <a
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-20 text-heading underline decoration-cobalt underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Otwórz stronę
            </a>
          ) : null}
        </div>
      </div>
    </article>
    </TiltSurface>
  );
}

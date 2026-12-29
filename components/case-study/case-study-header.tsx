import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DeviceShowcase } from "@/components/sections/device-showcase";
import { reveal } from "@/lib/reveal";
import { categoryLabels, stageLabels, type Project } from "@/types/project";

export function CaseStudyHeader({ project }: { project: Project }) {
  const industry = project.ownProject ? "Własny projekt" : (project.eyebrow ?? categoryLabels[project.category]);

  return (
    <>
      <header className="rise rounded-3xl border border-line bg-surface p-6 sm:p-10">
        <Link href="/#projekty" className="text-sm text-muted hover:text-heading">
          Wróć do realizacji
        </Link>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge tone="cobalt">{industry}</Badge>
          <Badge>{stageLabels[project.stage]}</Badge>
          <Badge>{project.year}</Badge>
        </div>
        {project.headline ? <p className="mt-5 text-sm font-medium text-cobalt">{project.title}</p> : null}
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-heading sm:text-4xl sm:leading-tight">
          {project.headline ?? project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-body">{project.lead ?? project.summary}</p>
        {project.benefits?.length ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.benefits.map((benefit) => (
              <li key={benefit}>
                <Badge tone="cobalt">{benefit}</Badge>
              </li>
            ))}
          </ul>
        ) : project.highlightMetric ? (
          <p className="mt-6 text-sm font-medium text-heading">{project.highlightMetric}</p>
        ) : null}
        {project.siteUrl ? (
          <a
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-cobalt px-4 text-sm font-medium text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            Otwórz stronę
          </a>
        ) : null}
      </header>
      {project.cover ? (
        <div className="mt-6" {...reveal()}>
          <DeviceShowcase
            desktop={project.cover}
            mobile={project.coverMobile}
            alt={`${project.title}, strona główna`}
          />
        </div>
      ) : null}
      {project.outcomes?.length ? (
        <Story project={project} />
      ) : project.challenge || project.solution ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.challenge ? (
            <article {...reveal()} className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-sm font-medium text-heading">Wyzwanie</h2>
              <p className="mt-3 text-sm leading-6 text-body">{project.challenge}</p>
            </article>
          ) : null}
          {project.solution ? (
            <article {...reveal(80)} className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-sm font-medium text-heading">Rozwiązanie</h2>
              <p className="mt-3 text-sm leading-6 text-body">{project.solution}</p>
            </article>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function Story({ project }: { project: Project }) {
  return (
    <div className="mt-6 grid gap-4">
      {project.challenge ? (
        <article {...reveal()} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <h2 className="text-sm font-medium text-heading">Co było nie tak</h2>
          <p className="mt-3 text-sm leading-6 text-body">{project.challenge}</p>
          {project.challengePoints?.length ? (
            <ul className="mt-4 space-y-2">
              {project.challengePoints.map((point) => (
                <li key={point} className="text-sm leading-6 text-heading">
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ) : null}
      <article {...reveal(80)} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="text-sm font-medium text-heading">Co zmieniło się w pracy</h2>
        <ol className="mt-4 space-y-4">
          {project.outcomes?.map((outcome, index) => (
            <li key={outcome.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3">
              <span className="font-mono text-sm text-cobalt">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-sm font-medium text-heading">{outcome.title}</span>
                <span className="mt-1 block text-sm leading-6 text-body">{outcome.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}

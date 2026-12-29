"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { ArchitectureFlow } from "@/components/case-study/architecture-flow";
import { BeforeAfterSlider } from "@/components/case-study/before-after-slider";
import { MetricCounter } from "@/components/case-study/metric-counter";
import { reveal } from "@/lib/reveal";
import type { Project } from "@/types/project";

export function ProjectViewSwitcher({ project }: { project: Project }) {
  const triggers = [
    project.beforeAfter ? { value: "ui", label: "Wcześniej i teraz" } : null,
    project.architecture ? { value: "architecture", label: "Jak to działa" } : null,
    project.metrics?.length ? { value: "impact", label: "Co z tego wynikło" } : null,
  ].filter((item): item is { value: string; label: string } => item !== null);

  if (triggers.length === 0) return null;

  const defaultValue = triggers[0]?.value ?? "ui";

  return (
    <Tabs.Root defaultValue={defaultValue} className="mt-10" {...reveal()}>
      <Tabs.List className="flex flex-wrap gap-2" aria-label="Perspektywa projektu">
        {triggers.map((trigger) => (
          <Tabs.Trigger
            key={trigger.value}
            value={trigger.value}
            className="cursor-pointer rounded-xl border border-line px-3 py-2 text-sm text-body transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt data-[state=active]:border-line-strong data-[state=active]:bg-surface-hover data-[state=active]:text-heading"
          >
            {trigger.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {project.beforeAfter ? (
        <Tabs.Content value="ui" className="mt-6 outline-none">
          <BeforeAfterSlider data={project.beforeAfter} />
        </Tabs.Content>
      ) : null}
      {project.architecture ? (
        <Tabs.Content value="architecture" className="mt-6 outline-none">
          <ArchitectureFlow
            flow={project.architecture.flow}
            pattern={project.architecture.pattern}
            schema={project.architecture.databaseSchema}
            stack={project.architecture.stack}
          />
        </Tabs.Content>
      ) : null}
      {project.metrics?.length ? (
        <Tabs.Content value="impact" className="mt-6 outline-none">
          <MetricCounter metrics={project.metrics} />
        </Tabs.Content>
      ) : null}
    </Tabs.Root>
  );
}

"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Systems & AI",
  "Full-Stack",
  "Platform",
];

interface ProjectsArchiveClientProps {
  projects: ProjectItem[];
}

/** Filterable numbered project archive preserving the 1px chassis grid. */
export function ProjectsArchiveClient({ projects }: ProjectsArchiveClientProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <div className="col-span-1 flex flex-wrap items-center justify-between gap-3 bg-void px-6 py-4 sm:px-8 md:col-span-12">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((p) => p.category === filter).length;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? "border-indicator bg-indicator text-void"
                    : "border-structure bg-chassis text-muted hover:-translate-y-0.5 hover:border-indicator hover:text-signal"
                }`}
              >
                <span>{filter}</span>
                <span className={isActive ? "text-void/80" : "text-indicator"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] uppercase tracking-widest text-muted">
          Showing {visibleProjects.length} of {projects.length}
        </span>
      </div>

      {visibleProjects.map((project, index) => {
        const num = String(index + 1).padStart(2, "0");
        return (
          <article
            key={project.slug}
            style={{ animationDelay: `${index * 45}ms` }}
            className="animate-chassis-enter group relative col-span-1 overflow-hidden bg-void p-6 transition-colors duration-200 hover:bg-[#0c0c0e] sm:p-8 md:col-span-12"
          >
            <span
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-indicator transition-transform duration-300 group-hover:scale-x-100"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-6 top-4 select-none font-sans text-5xl font-black text-chassis transition-transform duration-300 group-hover:translate-x-1 sm:text-7xl"
              aria-hidden="true"
            >
              {num}
            </span>

            <div className="relative z-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-sans text-xl font-bold text-signal transition-colors group-hover:text-indicator sm:text-2xl">
                  {project.title}
                </h2>
                <span className="border border-structure bg-chassis px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
                  {project.category}
                </span>
                {project.metrics.map((metric) => (
                  <span
                    key={`${project.slug}-${metric.label}`}
                    className="border border-structure bg-chassis px-2 py-0.5 text-[10px] uppercase tracking-wider"
                  >
                    <span className="text-muted">{metric.label}: </span>
                    <span className="font-bold text-indicator">
                      {metric.value}
                    </span>
                  </span>
                ))}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-structure bg-chassis px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                      rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                      className="group/btn inline-flex items-center gap-1.5 border border-structure bg-chassis px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest text-signal transition-colors hover:border-indicator hover:bg-indicator hover:text-void"
                    >
                      <Globe className="h-3.5 w-3.5 text-indicator transition-colors group-hover/btn:text-void" />
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn inline-flex items-center gap-1.5 border border-structure bg-chassis px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-signal hover:text-signal"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}

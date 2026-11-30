"use client";

import * as React from "react";
import { Project } from "@/types";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

interface ProjectsFilterProps {
  projects: Project[];
}

type FilterCategory =
  | "All Projects"
  | "Java Full Stack"
  | "JavaScript / TypeScript"
  | "AI-Based Projects"
  | "Backend Development";

const FILTER_TABS: FilterCategory[] = [
  "All Projects",
  "Java Full Stack",
  "JavaScript / TypeScript",
  "AI-Based Projects",
  "Backend Development",
];

export function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const [selectedFilter, setSelectedFilter] = React.useState<FilterCategory>("All Projects");

  const filteredProjects = React.useMemo(() => {
    if (selectedFilter === "All Projects") return projects;

    return projects.filter((project) => {
      switch (selectedFilter) {
        case "Java Full Stack":
          return project.ecosystem === "Java" || project.category === "Java Full Stack";
        case "JavaScript / TypeScript":
          return project.ecosystem === "TypeScript" || project.category === "JavaScript / TypeScript";
        case "AI-Based Projects":
          return project.category === "AI-Based Projects" || project.techStack.includes("Google Gemini AI API");
        case "Backend Development":
          return (
            project.category === "Backend Development" ||
            project.category === "Java Full Stack" ||
            project.category === "AI-Based Projects" ||
            project.id === "storepulse"
          );
        default:
          return true;
      }
    });
  }, [projects, selectedFilter]);

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="tablist" aria-label="Project Categories">
        {FILTER_TABS.map((tab) => {
          const isSelected = selectedFilter === tab;
          const count =
            tab === "All Projects"
              ? projects.length
              : projects.filter((p) => {
                  if (tab === "Java Full Stack") return p.ecosystem === "Java" || p.category === "Java Full Stack";
                  if (tab === "JavaScript / TypeScript") return p.ecosystem === "TypeScript" || p.category === "JavaScript / TypeScript";
                  if (tab === "AI-Based Projects") return p.category === "AI-Based Projects" || p.techStack.includes("Google Gemini AI API");
                  if (tab === "Backend Development") return p.category === "Backend Development" || p.category === "Java Full Stack" || p.category === "AI-Based Projects" || p.id === "storepulse";
                  return true;
                }).length;

          return (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              role="tab"
              aria-selected={isSelected}
              className={cn(
                "px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all duration-200 border flex items-center gap-1.5",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card/60 text-muted-foreground border-border/80 hover:text-foreground hover:bg-muted/60"
              )}
            >
              <span>{tab}</span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.2 rounded-full",
                  isSelected ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

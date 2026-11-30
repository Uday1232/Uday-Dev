import Link from "next/link";
import { Project } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "./project-visual";
import { ArrowRight, Github, ExternalLink, Lock, CheckCircle2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="border-border/80 bg-card hover:border-primary/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm group">
      <div>
        {/* Top Visual Header */}
        <div className="p-3 sm:p-4 bg-muted/20 border-b border-border/70">
          <ProjectVisual projectId={project.id} title={project.title} />
        </div>

        <CardHeader className="p-4 sm:p-6 pt-4 sm:pt-5 pb-2 sm:pb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <Badge variant={project.ecosystem === "Java" ? "java" : "typescript"}>
              {project.category}
            </Badge>
            <span className="text-[11px] font-mono text-muted-foreground">
              {project.ecosystem} Ecosystem
            </span>
          </div>

          <CardTitle className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
          <p className="text-xs font-mono font-medium text-primary mt-0.5">
            {project.subtitle}
          </p>
        </CardHeader>

        <CardContent className="p-4 sm:p-6 space-y-3 pt-0 sm:pt-1">
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Tech Stack Pills (Core 4-5) */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono bg-muted/60 text-muted-foreground border border-border/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </CardContent>
      </div>

      {/* Action Footer */}
      <div className="p-4 sm:p-6 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <Button asChild variant="default" size="sm" className="font-mono text-xs">
          <Link href={`/projects/${project.id}`}>
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              title="View GitHub Repository"
              aria-label={`GitHub Repository for ${project.title}`}
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Code</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-border/60 bg-muted/40 text-[11px] text-muted-foreground cursor-default"
              title="Private repository"
            >
              <Lock className="w-3 h-3" />
              <span>Private Repository</span>
            </span>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              title="Open Live Deployment"
              aria-label={`Live Demo for ${project.title}`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Demo</span>
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

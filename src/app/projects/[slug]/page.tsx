import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projectsData } from "@/data";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/sections/project-visual";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Cpu,
  Database,
  Shield,
} from "lucide-react";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.id,
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projectsData.find((p) => p.id === params.slug);

  if (!project) {
    return {
      title: "Project Not Found | Uday.dev",
      description: "The requested project case study could not be located.",
    };
  }

  return {
    title: `${project.title} — Full Stack Case Study | Uday.dev`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — ${project.subtitle} | Uday.dev`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const projectIndex = projectsData.findIndex((p) => p.id === params.slug);
  const project = projectsData[projectIndex];

  if (!project) {
    notFound();
  }

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject = projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  return (
    <div className="py-12 sm:py-20 min-h-screen">
      <Container size="default" className="space-y-12">
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Project Header Banner */}
        <header className="space-y-4 border-b border-border/70 pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={project.ecosystem === "Java" ? "java" : "typescript"}>
              {project.category}
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">
              {project.ecosystem} Ecosystem
            </span>
            {project.featured && (
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/25">
                Featured Project
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg font-mono text-primary font-medium">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          {/* Action Links Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <Button asChild variant="default" size="md" className="font-mono text-xs">
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live Deployment
                </a>
              </Button>
            )}

            {project.githubUrl ? (
              <Button asChild variant="outline" size="md" className="font-mono text-xs">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub Repository
                </a>
              </Button>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-muted/40 text-xs font-mono text-muted-foreground">
                <Lock className="w-3.5 h-3.5" />
                <span>Private Repository</span>
              </div>
            )}
          </div>
        </header>

        {/* Executive Summary Card */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 text-xs font-mono">
          <Card className="border-border/80 bg-card p-3 sm:p-4">
            <span className="text-muted-foreground block text-[10px] uppercase">Ecosystem</span>
            <span className="text-foreground font-bold mt-1 block truncate">{project.ecosystem}</span>
          </Card>
          <Card className="border-border/80 bg-card p-3 sm:p-4">
            <span className="text-muted-foreground block text-[10px] uppercase">Architecture</span>
            <span className="text-primary font-bold mt-1 block truncate">Client-Server</span>
          </Card>
          <Card className="border-border/80 bg-card p-3 sm:p-4">
            <span className="text-muted-foreground block text-[10px] uppercase">Database</span>
            <span className="text-foreground font-bold mt-1 block truncate">PostgreSQL</span>
          </Card>
          <Card className="border-border/80 bg-card p-3 sm:p-4">
            <span className="text-muted-foreground block text-[10px] uppercase">Domain</span>
            <span className="text-foreground font-bold mt-1 block truncate">{project.category}</span>
          </Card>
        </div>

        {/* Problem Statement */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary" />
            <span>Problem Statement &amp; Challenges</span>
          </h2>
          <Card className="border-border/80 bg-card p-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.problemStatement}
            </p>
          </Card>
        </section>

        {/* Solution & Architecture */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Cpu className="w-5 h-5 text-primary" />
            <span>Solution &amp; System Architecture</span>
          </h2>
          <Card className="border-border/80 bg-card p-6 space-y-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.solutionArchitecture}
            </p>

            {/* Application Interface Preview */}
            <div className="pt-2">
              <span className="text-xs font-mono uppercase text-muted-foreground block mb-2">
                Application Interface Preview:
              </span>
              <ProjectVisual projectId={project.id} title={project.title} />
            </div>
          </Card>
        </section>

        {/* Key Features */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>Key Features</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.keyFeatures.map((feat, idx) => (
              <Card key={idx} className="border-border/80 bg-card p-4 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feat}</span>
              </Card>
            ))}
          </div>
        </section>

        {/* Deep Dive: Technical Challenges & Engineering Solutions */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span>Engineering Challenges &amp; Technical Solutions</span>
          </h2>

          <div className="space-y-4">
            {project.challengesAndSolutions.map((item, idx) => (
              <Card key={idx} className="border-border/80 bg-card overflow-hidden">
                <div className="p-4 sm:p-5 bg-destructive/5 border-b border-border/70 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono uppercase text-amber-400 font-semibold block">
                      Engineering Challenge #{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-foreground mt-0.5">
                      {item.challenge}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-card/60 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono uppercase text-emerald-400 font-semibold block">
                      Architectural Solution
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Complete Technology Stack */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            <span>Complete Technology Stack</span>
          </h2>
          <Card className="border-border/80 bg-card p-6">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-muted/60 text-foreground border border-border/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </section>

        {/* Bottom Pagination / Project Switcher */}
        <footer className="pt-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg border border-border/60 bg-card w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 text-primary" />
              <div>
                <span className="text-[10px] uppercase text-muted-foreground/80 block">Previous Project</span>
                <span className="font-semibold text-foreground">{prevProject.title}</span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.id}`}
              className="flex items-center justify-end gap-2 text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg border border-border/60 bg-card w-full sm:w-auto text-right"
            >
              <div>
                <span className="text-[10px] uppercase text-muted-foreground/80 block">Next Project</span>
                <span className="font-semibold text-foreground">{nextProject.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-primary" />
            </Link>
          )}
        </footer>
      </Container>
    </div>
  );
}

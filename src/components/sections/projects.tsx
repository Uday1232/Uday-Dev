import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectsFilter } from "./projects-filter";
import { projectsData } from "@/data";

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-border/60">
      <Container size="wide">
        <SectionHeader
          badge="FEATURED PROJECTS"
          title="Production-Ready Full Stack Solutions"
          description="Explore real-world platforms engineered across Java and JavaScript/TypeScript ecosystems, featuring database concurrency control, AI integration, and real-time WebSockets."
          align="center"
        />

        <ProjectsFilter projects={projectsData} />
      </Container>
    </section>
  );
}

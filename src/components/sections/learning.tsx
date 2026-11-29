import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { LearningTabs } from "./learning-tabs";
import { learningData, resourcesData } from "@/data";

export function Learning() {
  return (
    <section id="learning" className="py-20 sm:py-28 border-t border-border/60">
      <Container size="wide">
        <SectionHeader
          badge="CONTINUOUS LEARNING"
          title="Technical Growth &amp; Knowledge Base"
          description="Active technical roadmaps, milestone tracking, and curated authoritative documentation."
          align="center"
        />

        <LearningTabs
          roadmap={learningData}
          resources={resourcesData}
        />
      </Container>
    </section>
  );
}

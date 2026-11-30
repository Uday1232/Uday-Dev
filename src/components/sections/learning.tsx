import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { LearningTabs } from "./learning-tabs";
import { resourcesData } from "@/data";

export function Learning() {
  return (
    <section id="learning" className="py-20 sm:py-28 border-t border-border/60">
      <Container size="wide">
        <SectionHeader
          badge="KNOWLEDGE BASE"
          title="Curated Technical Resources &amp; Masterclasses"
          description="Authoritative masterclasses, architectural deep dives, and courses that power my continuous engineering growth."
          align="center"
        />

        <LearningTabs resources={resourcesData} />
      </Container>
    </section>
  );
}

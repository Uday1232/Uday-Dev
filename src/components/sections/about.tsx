import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { personalData } from "@/data";
import { MapPin } from "lucide-react";
import { AboutNarrative } from "./about-narrative";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-border/60 bg-muted/20">
      <Container size="wide">
        <SectionHeader
          badge="ABOUT ME"
          title="Building Scalable Applications. Creating Meaningful Solutions."
          description="A look into my background, backend engineering focus, dual ecosystems, and core architectural principles."
          align="center"
        />

        {/* Narrative & Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Portrait Column (4 cols on desktop, centered on mobile) */}
          <div className="lg:col-span-4 w-full flex justify-center">
            <div className="w-full max-w-sm rounded-2xl border border-border/60 bg-card p-3 shadow-md ring-1 ring-border/40 transition-colors hover:border-primary/40">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-card">
                <Image
                  src={personalData.avatarUrl || "/images/uday-profile.png"}
                  alt={personalData.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 380px, 350px"
                  className="object-cover object-top"
                />
              </div>

              {/* Caption Strip */}
              <div className="pt-3 pb-1 text-center font-mono text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                <span className="font-heading font-semibold text-foreground">{personalData.name}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-primary inline" />
                  Pune, India
                </span>
              </div>

              {personalData.availability && (
                <div className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-mono text-emerald-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{personalData.availability.status}</span>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Narrative & Metrics Column (8 cols on desktop) */}
          <div className="lg:col-span-8">
            <AboutNarrative />
          </div>
        </div>

        {/* Dual Ecosystems Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalData.ecosystems.map((eco) => (
            <Card key={eco.id} className="border-border/80 bg-card hover:border-primary/40 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-1.5">
                  <Badge variant={eco.id.includes("java") ? "java" : "typescript"}>
                    {eco.id.includes("java") ? "Ecosystem 1" : "Ecosystem 2"}
                  </Badge>
                  <span className="text-xs font-mono text-muted-foreground">{eco.title}</span>
                </div>
                <CardTitle className="text-lg font-heading text-foreground">{eco.subtitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {eco.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {eco.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-muted/60 text-muted-foreground border border-border/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key Highlights */}
                <div className="pt-2 border-t border-border/60 space-y-1.5">
                  <span className="text-[11px] font-mono font-semibold uppercase text-foreground block">
                    Verified Highlights:
                  </span>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {eco.keyHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

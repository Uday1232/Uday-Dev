"use client";

import * as React from "react";
import { LearningItem, ResourceItem, TechnicalNote } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Compass,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { RoadmapInteractive } from "./roadmap-interactive";

interface LearningTabsProps {
  roadmap: LearningItem[];
  resources: ResourceItem[];
  notes?: TechnicalNote[];
}

type MainTab = "roadmap" | "resources";

const RESOURCE_TECH_FILTERS = [
  "All",
  "Java",
  "Spring Boot",
  "TypeScript",
  "Next.js",
  "Databases",
  "System Design",
  "AI / Generative AI",
];

export function LearningTabs({ roadmap, resources }: LearningTabsProps) {
  const [activeTab, setActiveTab] = React.useState<MainTab>("roadmap");
  const [selectedTech, setSelectedTech] = React.useState<string>("All");

  const filteredResources = React.useMemo(() => {
    if (selectedTech === "All") return resources;
    return resources.filter((res) => res.technology === selectedTech);
  }, [resources, selectedTech]);

  return (
    <div className="space-y-8">
      {/* Top Subsection Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border/80 pb-4" role="tablist">
        <button
          onClick={() => setActiveTab("roadmap")}
          role="tab"
          aria-selected={activeTab === "roadmap"}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 border",
            activeTab === "roadmap"
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:bg-muted/60"
          )}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Active Roadmap ({roadmap.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("resources")}
          role="tab"
          aria-selected={activeTab === "resources"}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 border",
            activeTab === "resources"
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:bg-muted/60"
          )}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Curated Resources ({resources.length})</span>
        </button>
      </div>

      {/* 1. Active Roadmap Tab Content */}
      {activeTab === "roadmap" && (
        <RoadmapInteractive items={roadmap} />
      )}

      {/* 2. Curated Resources Tab Content */}
      {activeTab === "resources" && (
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h3 className="text-base font-heading font-bold text-foreground">Authoritative Documentation &amp; Courses</h3>
            <p className="text-xs text-muted-foreground">
              Official manuals, books, and deep architectural courses I reference and learn from.
            </p>
          </div>

          {/* Technology Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {RESOURCE_TECH_FILTERS.map((tech) => {
              const isSelected = selectedTech === tech;
              return (
                <button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-mono transition-all duration-150 border",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                      : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted"
                  )}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => (
              <Card key={res.id} className="border-border/80 bg-card hover:border-primary/40 transition-colors flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="outline" className="text-[10px] font-mono">
                      {res.technology}
                    </Badge>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/60">
                      {res.platform}
                    </span>
                  </div>

                  <CardTitle className="text-sm font-heading font-bold text-foreground line-clamp-1">
                    {res.title}
                  </CardTitle>

                  {res.creator && (
                    <span className="text-[11px] font-mono text-primary font-medium block">
                      By {res.creator}
                    </span>
                  )}
                </CardHeader>

                <CardContent className="space-y-4 pt-1">
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {res.description}
                  </p>

                  <div className="pt-2 border-t border-border/60">
                    <Button asChild variant="outline" size="sm" className="w-full justify-between font-mono text-xs">
                      <a href={res.url} target="_blank" rel="noopener noreferrer">
                        <span>Visit Resource</span>
                        <ExternalLink className="w-3.5 h-3.5 text-primary ml-1" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import * as React from "react";
import { LearningItem, ResourceItem } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Play,
  GraduationCap,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LearningTabsProps {
  roadmap?: LearningItem[];
  resources: ResourceItem[];
}

const RESOURCE_TECH_FILTERS = [
  { id: "All", label: "All Masterclasses" },
  { id: "Core Java", label: "Core Java" },
  { id: "Spring Boot", label: "Spring Boot & AI" },
  { id: "JavaScript & Node.js", label: "JavaScript" },
  { id: "Data Structures & Algorithms", label: "DSA & Algorithms" },
  { id: "System Design", label: "System Design" },
  { id: "Backend Engineering", label: "Backend Principles" },
  { id: "AI Engineering", label: "AI Engineering" },
];

export function LearningTabs({ resources }: LearningTabsProps) {
  const [selectedTech, setSelectedTech] = React.useState<string>("All");

  const filteredResources = React.useMemo(() => {
    if (selectedTech === "All") return resources;
    return resources.filter((res) => res.technology === selectedTech);
  }, [resources, selectedTech]);

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-200">
      {/* Technology Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1" role="tablist" aria-label="Masterclass Topics">
        {RESOURCE_TECH_FILTERS.map((tech) => {
          const isSelected = selectedTech === tech.id;
          const count =
            tech.id === "All"
              ? resources.length
              : resources.filter((r) => r.technology === tech.id).length;

          return (
            <button
              key={tech.id}
              onClick={() => setSelectedTech(tech.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all duration-150 border flex items-center gap-1.5",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                  : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:bg-muted/60"
              )}
            >
              <span>{tech.label}</span>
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

      {/* Resources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredResources.map((res) => {
          const isYouTube = res.platform.toLowerCase().includes("youtube");

          return (
            <Card
              key={res.id}
              className="border-border/80 bg-card hover:border-primary/50 transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md group overflow-hidden"
            >
              <div>
                {/* Card Header */}
                <CardHeader className="p-4 sm:p-6 pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      {isYouTube ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-rose-500/10 text-rose-500 dark:text-rose-400 border border-rose-500/25">
                          <Play className="w-3 h-3 fill-current" />
                          YouTube Masterclass
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/25">
                          <GraduationCap className="w-3.5 h-3.5" />
                          Udemy Course
                        </span>
                      )}

                      {res.badge && (
                        <Badge variant="outline" className="text-[10px] font-mono">
                          {res.badge}
                        </Badge>
                      )}
                    </div>

                    {res.durationOrFormat && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground bg-muted/60 px-2 py-0.5 rounded border border-border/60">
                        <Clock className="w-3 h-3 text-primary" />
                        {res.durationOrFormat}
                      </span>
                    )}
                  </div>

                  <CardTitle className="text-base sm:text-lg font-heading font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {res.title}
                  </CardTitle>

                  {res.creator && (
                    <div className="pt-1 flex items-center gap-1.5 text-xs text-primary font-mono font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      <span>Instructor / Creator: {res.creator}</span>
                    </div>
                  )}
                </CardHeader>

                {/* Card Body */}
                <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-4">
                  {/* Short Info / Value Proposition */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {res.description}
                  </p>

                  {/* Covered Topics Section */}
                  {res.topics && res.topics.length > 0 && (
                    <div className="pt-3 border-t border-border/60 space-y-2">
                      <span className="text-[11px] font-mono uppercase font-semibold text-foreground flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        <span>Core Topics &amp; Competencies Covered:</span>
                      </span>

                      <div className="flex flex-wrap gap-1.5">
                        {res.topics.map((topic, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-muted/60 text-muted-foreground border border-border/70 hover:text-foreground hover:border-primary/40 transition-colors"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </div>

              {/* Card Action Footer */}
              <div className="p-4 sm:p-6 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 bg-muted/15">
                {res.level ? (
                  <span className="text-[11px] font-mono text-muted-foreground">
                    Level: <span className="text-foreground font-semibold">{res.level}</span>
                  </span>
                ) : (
                  <div />
                )}

                <Button asChild variant="default" size="sm" className="font-mono text-xs gap-1.5 shadow-sm">
                  <a href={res.url} target="_blank" rel="noopener noreferrer">
                    {isYouTube ? (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch on YouTube</span>
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>View on Udemy</span>
                      </>
                    )}
                    <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                  </a>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

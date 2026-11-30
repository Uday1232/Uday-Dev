"use client";

import * as React from "react";
import { LearningItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Compass,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Layers,
  Database,
  Cpu,
  Cloud,
  ChevronRight,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RoadmapInteractiveProps {
  items: LearningItem[];
}

type StatusFilter = "all" | "In Progress" | "Planned";

export function RoadmapInteractive({ items }: RoadmapInteractiveProps) {
  const [selectedId, setSelectedId] = React.useState<string>(items[0]?.id || "");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");

  const filteredItems = React.useMemo(() => {
    if (statusFilter === "all") return items;
    return items.filter((item) => item.status === statusFilter);
  }, [items, statusFilter]);

  // Ensure selected item is valid within filtered list
  const activeItem = React.useMemo(() => {
    return items.find((item) => item.id === selectedId) || filteredItems[0] || items[0];
  }, [items, filteredItems, selectedId]);

  const activeIndex = items.findIndex((item) => item.id === activeItem.id);

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % items.length;
    setSelectedId(items[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + items.length) % items.length;
    setSelectedId(items[prevIdx].id);
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "distributed systems":
        return <Layers className="w-4 h-4 text-cyan-400" />;
      case "backend & ai":
        return <Sparkles className="w-4 h-4 text-primary" />;
      case "cloud & infrastructure":
        return <Cloud className="w-4 h-4 text-violet-400" />;
      case "database engineering":
        return <Database className="w-4 h-4 text-emerald-400" />;
      default:
        return <Cpu className="w-4 h-4 text-primary" />;
    }
  };

  const getApplicationContext = (id: string) => {
    switch (id) {
      case "system-design":
        return "Applied to StorePulse caching hierarchies, horizontal sharding tradeoffs, and resilient service boundaries.";
      case "spring-ai":
        return "Directly implemented in SmartHire for structured resume evaluation, Gemini 1.5 Pro prompt pipelines, and candidate scoring.";
      case "k8s-cloud":
        return "Applied to containerized multi-tier deployments, Docker Compose orchestration, and AWS cloud hosting.";
      case "db-internals":
        return "Applied to PostgreSQL composite B-Tree indexing, MVCC transaction isolation, and atomic state transitions.";
      default:
        return "Integrated into production architectures across Java and TypeScript ecosystems.";
    }
  };

  return (
    <div className="space-y-8">
      {/* Filter and Overview Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-b border-border/60">
        <div>
          <h3 className="text-base font-heading font-bold text-foreground flex items-center gap-2">
            <Compass className="w-4 h-4 text-primary" />
            <span>Interactive Engineering Roadmap</span>
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Select any milestone to inspect practical architecture goals and competencies.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 p-1 rounded-lg bg-muted/40 border border-border/60 text-[11px] sm:text-xs font-mono">
          <button
            onClick={() => setStatusFilter("all")}
            className={cn(
              "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md transition-colors",
              statusFilter === "all"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All ({items.length})
          </button>
          <button
            onClick={() => setStatusFilter("In Progress")}
            className={cn(
              "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md transition-colors flex items-center gap-1",
              statusFilter === "In Progress"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>In Progress ({items.filter((i) => i.status === "In Progress").length})</span>
          </button>
          <button
            onClick={() => setStatusFilter("Planned")}
            className={cn(
              "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md transition-colors flex items-center gap-1",
              statusFilter === "Planned"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Clock className="w-3 h-3 text-amber-400" />
            <span>Planned ({items.filter((i) => i.status === "Planned").length})</span>
          </button>
        </div>
      </div>

      {/* Visual Stepper Pipeline Track (Desktop & Tablet) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        {items.map((item, idx) => {
          const isSelected = item.id === activeItem.id;
          const isInProgress = item.status === "In Progress";
          return (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "p-2.5 sm:p-3 rounded-xl border text-left transition-all duration-200 select-none relative group",
                isSelected
                  ? "bg-primary/10 border-primary ring-1 ring-primary/40 shadow-sm"
                  : "bg-card border-border/80 hover:border-primary/40 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className={cn(
                  "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded",
                  isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}>
                  0{idx + 1}
                </span>

                <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-mono">
                  {isInProgress ? (
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Active
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-amber-400">
                      <Clock className="w-3 h-3" />
                      Planned
                    </span>
                  )}
                </div>
              </div>

              <div className="font-heading font-bold text-xs text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                {item.topic}
              </div>

              <div className="text-[11px] text-muted-foreground font-mono mt-0.5">
                {item.category}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Milestone Deep Dive Showcase */}
      <Card className="border-border/80 bg-card/90 shadow-md overflow-hidden ring-1 ring-border/50">
        <div className="p-5 sm:p-7 space-y-6">
          {/* Top Status & Meta Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/30">
                  Milestone 0{activeIndex + 1} of 0{items.length}
                </span>
                <Badge variant="outline" className="text-xs font-mono gap-1">
                  {getCategoryIcon(activeItem.category)}
                  <span>{activeItem.category}</span>
                </Badge>
              </div>

              <h4 className="text-xl sm:text-2xl font-heading font-extrabold text-foreground pt-1">
                {activeItem.topic}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-lg border border-border/60">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                <span>Started: {activeItem.startDate}</span>
              </span>

              <Badge
                variant={activeItem.status === "In Progress" ? "default" : "outline"}
                className="text-xs font-mono px-3 py-1.5"
              >
                {activeItem.status === "In Progress" ? "⚡ In Progress" : "🎯 Planned"}
              </Badge>
            </div>
          </div>

          {/* Description & Applied Impact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                  Milestone Overview &amp; Learning Objectives:
                </span>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              {/* Applied Architecture Strip */}
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border/70 flex items-start gap-2.5">
                <Target className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <span className="font-semibold text-foreground block">
                    Practical Engineering Application:
                  </span>
                  <p className="text-muted-foreground leading-relaxed">
                    {getApplicationContext(activeItem.id)}
                  </p>
                </div>
              </div>
            </div>

            {/* Target Competencies & Tech Stack */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
                Target Competencies &amp; Tooling:
              </span>

              <div className="flex flex-wrap gap-1.5">
                {activeItem.relatedTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-muted/70 text-foreground border border-border/70 flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-border/60 text-xs text-muted-foreground font-mono">
                <span>Phase Progress: </span>
                <span className={cn(
                  "font-bold",
                  activeItem.status === "In Progress" ? "text-emerald-400" : "text-amber-400"
                )}>
                  {activeItem.status === "In Progress" ? "Active Deep Dive (Weekly Cadence)" : "Scheduled for Next Sprint"}
                </span>
              </div>
            </div>
          </div>

          {/* Stepper Navigation Footer */}
          <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-3 text-xs font-mono">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              className="font-mono text-xs gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Milestone</span>
            </Button>

            <div className="flex items-center gap-1 text-muted-foreground">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  onClick={() => setSelectedId(it.id)}
                  aria-label={`Jump to milestone 0${i + 1}`}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all",
                    it.id === activeItem.id
                      ? "bg-primary w-6"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  )}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              className="font-mono text-xs gap-1.5"
            >
              <span>Next Milestone</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

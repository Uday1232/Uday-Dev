"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Code2,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  Server,
  Layers,
  Sparkles,
  Zap,
  Target,
  Database,
  Globe,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NarrativeLens = "overview" | "java" | "typescript" | "principles";

interface MetricItem {
  id: NarrativeLens;
  value: string;
  label: string;
  period: string;
  colorClass: string;
}

const METRICS: MetricItem[] = [
  {
    id: "overview",
    value: "7.91",
    label: "B.E. Computer CGPA",
    period: "Graduated",
    colorClass: "text-primary",
  },
  {
    id: "principles",
    value: "4",
    label: "Production Apps",
    period: "Java & TypeScript",
    colorClass: "text-secondary",
  },
  {
    id: "typescript",
    value: "42",
    label: "Automated Tests",
    period: "Jest & Supertest",
    colorClass: "text-foreground",
  },
  {
    id: "java",
    value: "2",
    label: "Core Ecosystems",
    period: "Java & TypeScript",
    colorClass: "text-emerald-400",
  },
];

export function AboutNarrative() {
  const [activeLens, setActiveLens] = React.useState<NarrativeLens>("overview");

  return (
    <div className="space-y-6">
      {/* Interactive Narrative Card */}
      <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 shadow-sm transition-all duration-200">
        {/* Interactive Lens Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-border/60">
          <button
            onClick={() => setActiveLens("overview")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 flex items-center gap-1.5 border",
              activeLens === "overview"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveLens("java")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 flex items-center gap-1.5 border",
              activeLens === "java"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted"
            )}
          >
            <Server className="w-3.5 h-3.5" />
            <span>Java &amp; Spring</span>
          </button>

          <button
            onClick={() => setActiveLens("typescript")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 flex items-center gap-1.5 border",
              activeLens === "typescript"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted"
            )}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Next.js &amp; TypeScript</span>
          </button>

          <button
            onClick={() => setActiveLens("principles")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 flex items-center gap-1.5 border",
              activeLens === "principles"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted"
            )}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Engineering Principles</span>
          </button>
        </div>

        {/* Content based on Active Lens */}
        {activeLens === "overview" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span>Full Stack Developer — Pune, India</span>
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Full Stack Developer specializing in both <strong className="text-foreground">Java Full Stack</strong> (Java 21, Spring Boot, Spring Security, Hibernate/JPA) and <strong className="text-foreground">JavaScript/TypeScript Full Stack</strong> (Next.js 14, React 18, Node.js, Express.js).
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Graduated with a Bachelor of Engineering in Computer Engineering from{" "}
              <strong className="text-foreground font-semibold">Pravara Rural Engineering College</strong> (Completed with a{" "}
              <strong className="text-primary font-semibold font-mono">7.91 CGPA</strong>). I bridge strong backend foundations—relational database modeling, secure JWT/RBAC authentication, and transactional integrity—with modern, reactive web interfaces.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
              <Badge variant="outline" className="gap-1.5 py-1">
                <GraduationCap className="w-3.5 h-3.5 text-primary" />
                B.E. Computer Engineering (Completed • 7.91 CGPA)
              </Badge>
              <Badge variant="outline" className="gap-1.5 py-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Spring Security &amp; JWT RBAC
              </Badge>
              <Badge variant="outline" className="gap-1.5 py-1">
                <Database className="w-3.5 h-3.5 text-blue-400" />
                Relational Architecture &amp; REST APIs
              </Badge>
            </div>
          </div>
        )}

        {activeLens === "java" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              <span>Java Full Stack Ecosystem</span>
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Engineering enterprise-grade backend services with <strong className="text-foreground">Java 21, Spring Boot, Spring Data JPA, and PostgreSQL</strong>. Experienced in building clean REST APIs, handling database migrations via Flyway, and securing endpoints with Spring Security.
            </p>

            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">SmartHire:</strong> AI-powered hiring platform with Google Gemini &amp; Spring AI, role-based application workflows, and automated resume screening.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Hotel Automation System:</strong> Full-stack booking solution with Razorpay payment processing and idempotent transaction records.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Internship Experience:</strong> Developed scalable Java REST APIs at Technogrowth Software Solutions in an Agile environment.
                </span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px]">
              {["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Hibernate", "Flyway", "Docker"].map((tech) => (
                <span key={tech} className="px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/60">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeLens === "typescript" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              <span>JavaScript / TypeScript Ecosystem</span>
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Engineering reactive web applications with <strong className="text-foreground">Next.js 14 App Router, React 18, Node.js, Express, and Prisma ORM</strong>. Focused on end-to-end type safety, responsive performance, and real-time WebSockets.
            </p>

            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">StorePulse:</strong> Multi-store POS platform featuring Socket.IO real-time inventory updates and backed by 42 automated tests.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">RestaurantOS:</strong> Full-stack restaurant operations platform with QR table ordering, kitchen display system, and recipe deduction.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Modern Frontend:</strong> Server-first architecture with Next.js Server Components, Tailwind CSS, and optimized data fetching.
                </span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[11px]">
              {["TypeScript", "Next.js 14", "React 18", "Node.js", "Express", "Prisma ORM", "Socket.IO", "Redis"].map((tech) => (
                <span key={tech} className="px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/60">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeLens === "principles" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span>Engineering Values &amp; Philosophy</span>
            </h3>

            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Strict Data Integrity:</strong> Clean relational schema design, atomic ACID transactions, and explicit domain boundaries.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Production-First Code:</strong> Containerized Docker configurations, schema migrations, and thorough automated testing.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  <strong className="text-foreground">Continuous Evolution:</strong> Expanding knowledge in distributed systems, clean architecture, and practical AI integrations.
                </span>
              </li>
            </ul>

            <div className="pt-2 border-t border-border/60 flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>Always building with maintainability, readability, and performance in mind.</span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Metric Cards (Click to switch focus) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
        {METRICS.map((metric) => {
          const isSelected = activeLens === metric.id;
          return (
            <Card
              key={metric.label}
              onClick={() => setActiveLens(metric.id)}
              className={cn(
                "p-3 sm:p-4 text-center cursor-pointer transition-all duration-150 border select-none group",
                isSelected
                  ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary/30"
                  : "border-border/80 bg-card/80 hover:border-primary/40 hover:bg-card"
              )}
            >
              <span className={cn("text-xl sm:text-3xl font-heading font-extrabold block transition-transform group-hover:scale-105", metric.colorClass)}>
                {metric.value}
              </span>
              <span className="text-[11px] sm:text-xs text-muted-foreground font-medium mt-1 block line-clamp-1">
                {metric.label}
              </span>
              <span className="text-[10px] sm:text-[11px] text-muted-foreground/80 font-mono mt-0.5 block truncate">
                {metric.period}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

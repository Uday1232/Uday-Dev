import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data";
import { Code, Server, Layout, Database, Cloud, Wrench, Sparkles } from "lucide-react";

export function Skills() {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "languages":
        return <Code className="w-5 h-5 text-amber-400" />;
      case "backend":
        return <Server className="w-5 h-5 text-blue-400" />;
      case "frontend":
        return <Layout className="w-5 h-5 text-cyan-400" />;
      case "databases":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "cloud-devops":
        return <Cloud className="w-5 h-5 text-violet-400" />;
      case "tools-integrations":
        return <Wrench className="w-5 h-5 text-rose-400" />;
      case "ai-engineering":
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      default:
        return <Code className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-border/60">
      <Container size="wide">
        <SectionHeader
          badge="TECHNICAL SKILLS"
          title="Technical Skills"
          description="Core languages, frameworks, and infrastructure tools applied across my projects and internships."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skillCategories.map((cat) => (
            <Card
              key={cat.id}
              className="border-border/80 bg-card hover:border-primary/40 transition-colors flex flex-col justify-between"
            >
              <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="p-2 rounded-lg bg-muted/60 border border-border/80 shrink-0">
                    {getCategoryIcon(cat.id)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-sm sm:text-base text-foreground font-bold">
                        {cat.category}
                      </CardTitle>
                      {cat.badge && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/25">
                          {cat.badge}
                        </span>
                      )}
                    </div>
                    {cat.description && (
                      <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                        {cat.description}
                      </p>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6 pt-1 sm:pt-2 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={
                        skill.highlighted
                          ? "inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/25"
                          : "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] sm:text-xs font-mono bg-muted/50 text-muted-foreground border border-border/60 hover:text-foreground transition-colors"
                      }
                      title={skill.context ? `Context: ${skill.context}` : undefined}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>

                {/* Project / Learning Context Snippets */}
                <div className="pt-2 border-t border-border/50 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground/80 block">
                    {cat.id === "ai-engineering" ? "Learning Context:" : "Project Context:"}
                  </span>
                  <ul className="text-[11px] text-muted-foreground space-y-0.5">
                    {cat.skills
                      .filter((s) => s.highlighted && s.context)
                      .slice(0, 2)
                      .map((s) => (
                        <li key={s.name} className="truncate" title={`${s.name}: ${s.context}`}>
                          <strong className="text-foreground/90 font-mono">{s.name}:</strong>{" "}
                          <span>{s.context}</span>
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

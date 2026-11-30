import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { experienceData, educationData } from "@/data";
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, FileText, ExternalLink } from "lucide-react";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-border/60 bg-muted/20">
      <Container size="wide">
        <SectionHeader
          badge="EXPERIENCE & EDUCATION"
          title="Industry Experience & Academic Background"
          description="Professional internship experience in Pune alongside computer engineering degree."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Professional Experience Track */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">Professional Experience</h3>
            </div>

            <div className="space-y-6 relative border-l-2 border-primary/30 ml-2 sm:ml-4 pl-4 sm:pl-6">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Node */}
                  <span className="absolute -left-[23px] sm:-left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>

                  <Card className="border-border/80 bg-card hover:border-primary/40 transition-colors shadow-sm">
                    <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <CardTitle className="text-base sm:text-lg text-foreground font-bold">{exp.role}</CardTitle>
                          <p className="text-xs sm:text-sm font-medium text-primary mt-0.5">{exp.company}</p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md border border-border/60 w-fit">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </CardHeader>

                    <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-4">
                      {/* Responsibilities Bullets */}
                      <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Chips */}
                      <div className="pt-2 border-t border-border/60">
                        <span className="text-[10px] sm:text-[11px] font-mono uppercase text-muted-foreground/80 block mb-1.5">
                          Technologies Used:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono bg-primary/10 text-primary border border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Certificate & Credential Link */}
                      {exp.certificateUrl && (
                        <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
                          {exp.credentialId ? (
                            <span className="text-[11px] font-mono text-muted-foreground">
                              Credential ID: <span className="text-foreground font-semibold">{exp.credentialId}</span>
                            </span>
                          ) : (
                            <span className="text-[11px] font-mono text-muted-foreground">
                              Technogrowth Software Solutions
                            </span>
                          )}

                          <a
                            href={exp.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/25 hover:bg-primary/20 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>View Certificate</span>
                            <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
                          </a>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Education Track */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">Academic Education</h3>
            </div>

            <div className="space-y-4 relative border-l-2 border-secondary/30 ml-2 sm:ml-4 pl-4 sm:pl-6">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Node */}
                  <span className="absolute -left-[23px] sm:-left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border-2 border-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  </span>

                  <Card className="border-border/80 bg-card hover:border-secondary/40 transition-colors shadow-sm p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-sm font-bold text-foreground">{edu.degree}</span>
                      <span className="text-xs font-mono font-bold text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20 shrink-0">
                        {edu.score}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground">{edu.institution}</p>

                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground/80 pt-2 mt-2 border-t border-border/50">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {edu.period}
                      </span>
                      <Badge variant={edu.status === "Completed" ? "success" : "default"} className="text-[10px] py-0">
                        {edu.status}
                      </Badge>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

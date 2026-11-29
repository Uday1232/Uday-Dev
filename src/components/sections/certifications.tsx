"use client";

import * as React from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CertificateModal } from "./certificate-modal";
import { certificationsData } from "@/data";
import { CertificationItem } from "@/types";
import {
  Award,
  ShieldCheck,
  ExternalLink,
  Eye,
  FileText,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Java", "Web Development", "Mobile Development"];

export function Certifications() {
  const [activeCert, setActiveCert] = React.useState<CertificationItem | null>(null);
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const filteredCerts = React.useMemo(() => {
    if (selectedCategory === "All") return certificationsData;
    return certificationsData.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const hasCertifications = certificationsData.length > 0;

  return (
    <section id="certifications" className="py-20 sm:py-28 border-t border-border/60 bg-muted/20">
      <Container size="wide">
        <SectionHeader
          badge="EARNED CREDENTIALS"
          title="Certifications &amp; Verified Credentials"
          description="Independently verified internship completion and coursework certificates. All credentials are fully documented with official PDF records and verification IDs."
          align="center"
        />

        {/* Category Filter Tabs */}
        {hasCertifications && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10" role="tablist">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === "All"
                  ? certificationsData.length
                  : certificationsData.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  role="tab"
                  aria-selected={isSelected}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-150 border",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                      : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  <span>{cat}</span>
                  <span className={cn("ml-1.5 text-[10px] opacity-80", isSelected ? "text-primary-foreground" : "text-muted-foreground")}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Gallery of Verified Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <Card
              key={cert.id}
              className="border-border/80 bg-card hover:border-primary/40 transition-all duration-200 flex flex-col justify-between shadow-xs group"
            >
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="outline" className="text-[11px] font-mono">
                      {cert.category}
                    </Badge>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {cert.issueDate}
                    </span>
                  </div>

                  <CardTitle className="text-base font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                    {cert.title}
                  </CardTitle>

                  <p className="text-xs text-primary font-mono font-medium pt-1">
                    {cert.issuingOrg}
                  </p>

                  {cert.credentialType && (
                    <div className="pt-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-muted/60 text-muted-foreground border border-border/60">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {cert.credentialType}
                      </span>
                    </div>
                  )}
                </CardHeader>

                <CardContent className="space-y-4 pt-1">
                  {cert.credentialId && (
                    <div className="text-[11px] font-mono text-muted-foreground bg-muted/30 p-2 rounded border border-border/50">
                      <span className="text-muted-foreground/80 block text-[10px] uppercase">Credential ID:</span>
                      <span className="text-foreground font-semibold break-all">{cert.credentialId}</span>
                    </div>
                  )}

                  {/* Skills Tagged */}
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                        Verified Skills:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted/50 text-muted-foreground border border-border/50"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-muted-foreground">
                            +{cert.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveCert(cert)}
                  className="font-mono text-xs gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-primary" />
                  <span>View Certificate</span>
                </Button>

                <div className="flex items-center gap-2">
                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md border border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                      title="Open Certificate PDF"
                      aria-label={`Open PDF for ${cert.title}`}
                    >
                      <FileText className="w-3.5 h-3.5 text-primary" />
                    </a>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-primary hover:underline inline-flex items-center gap-1 py-1"
                      title="Verify on Issuer Website"
                      aria-label={`Verify ${cert.title} on issuer website`}
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal Inspector */}
        <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
      </Container>
    </section>
  );
}

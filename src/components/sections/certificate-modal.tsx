"use client";

import * as React from "react";
import { CertificationItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  X,
  ExternalLink,
  Calendar,
  CheckCircle,
  ShieldCheck,
  FileText,
  Download,
} from "lucide-react";

interface CertificateModalProps {
  cert: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ cert, onClose }: CertificateModalProps) {
  // Escape key handler and scroll lock
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (cert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-background/85 backdrop-blur-md animate-in fade-in-0 duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-7 rounded-2xl border border-border/90 bg-card shadow-2xl z-10 space-y-5">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/25">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">
                  Verified Credential Inspection
                </span>
                {cert.credentialType && (
                  <Badge variant="outline" className="text-[10px] font-mono py-0">
                    {cert.credentialType}
                  </Badge>
                )}
              </div>
              <h3 id="cert-title" className="text-base sm:text-lg font-heading font-bold text-foreground">
                {cert.title}
              </h3>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close dialog"
            className="text-muted-foreground hover:text-foreground shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Embedded PDF Viewer Preview */}
        {cert.certificateUrl && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-primary" />
                <span>Certificate Document Preview</span>
              </span>
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline flex items-center gap-1 text-[11px]"
              >
                <span>Open in full tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-border/80 bg-muted/30 shadow-inner">
              <iframe
                src={`${cert.certificateUrl}#toolbar=0&navpanes=0`}
                title={`${cert.title} PDF Document`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* Credential Details Matrix */}
        <div className="space-y-2.5 text-xs font-mono bg-muted/40 p-4 rounded-xl border border-border/60">
          <div className="flex justify-between items-center py-1 border-b border-border/50">
            <span className="text-muted-foreground">Issuing Organization:</span>
            <span className="text-foreground font-bold">{cert.issuingOrg}</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-border/50">
            <span className="text-muted-foreground">Issue Date:</span>
            <span className="text-foreground">{cert.issueDate}</span>
          </div>

          {cert.credentialId && (
            <div className="flex justify-between items-center py-1 border-b border-border/50">
              <span className="text-muted-foreground">Credential ID:</span>
              <span className="text-primary font-mono font-semibold break-all">{cert.credentialId}</span>
            </div>
          )}

          <div className="flex justify-between items-center py-1">
            <span className="text-muted-foreground">Verification Status:</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              Verified &amp; Authenticated Record
            </span>
          </div>
        </div>

        {/* Associated Skills */}
        {cert.skills && cert.skills.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase text-muted-foreground block">
              Associated Technical Competencies:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs font-mono">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Actions Footer */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border/60">
          <Button variant="outline" size="sm" onClick={onClose} className="font-mono text-xs">
            Close Preview
          </Button>

          <div className="flex items-center gap-2">
            {cert.certificateUrl && (
              <Button asChild variant="outline" size="sm" className="font-mono text-xs gap-1.5">
                <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="w-3.5 h-3.5 text-primary" />
                  <span>Open PDF Document</span>
                </a>
              </Button>
            )}

            {cert.verificationUrl && (
              <Button asChild variant="default" size="sm" className="font-mono text-xs gap-1.5">
                <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer">
                  <span>Verify on Issuer Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card } from "@/components/ui/card";
import { ContactForm } from "./contact-form";
import { personalData, socialLinks } from "@/data";
import { Mail, Phone, MapPin, Github, Linkedin, Clock, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-border/60">
      <Container size="wide">
        <SectionHeader
          badge="GET IN TOUCH"
          title="Let's Build Scalable Solutions Together"
          description="Have an engineering role, technical opportunity, or project in mind? Reach out via direct channels or send a message below."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Communication Channels (Left) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="border-border/80 bg-card p-6 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-foreground">Direct Contact Channels</h3>

              <div className="space-y-3 text-xs">
                {/* Email */}
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors group"
                >
                  <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted-foreground/80 block">Email Address</span>
                    <span className="text-foreground font-mono font-medium">{personalData.email}</span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors group"
                >
                  <div className="p-2 rounded-md bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted-foreground/80 block">Phone / WhatsApp</span>
                    <span className="text-foreground font-mono font-medium">{personalData.phone}</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/60 text-muted-foreground">
                  <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted-foreground/80 block">Current Location</span>
                    <span className="text-foreground font-medium">{personalData.location}</span>
                  </div>
                </div>
              </div>

              {/* Professional Profiles */}
              <div className="pt-2 border-t border-border/60">
                <span className="text-[11px] font-mono uppercase text-muted-foreground/80 block mb-2">
                  Professional Profiles:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {socialLinks
                    .filter((l) => l.id !== "email")
                    .map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-md bg-muted/40 border border-border/60 text-xs text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          {link.id === "github" ? <Github className="w-3.5 h-3.5" /> : <Linkedin className="w-3.5 h-3.5" />}
                          {link.name}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-muted-foreground/60" />
                      </a>
                    ))}
                </div>
              </div>

              {/* Response Time Guarantee */}
              <div className="flex items-center gap-2 p-3 rounded-md bg-primary/5 border border-primary/20 text-xs text-primary font-mono">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Fast turnaround: Typically replies within 24 hours.</span>
              </div>
            </Card>
          </div>

          {/* Interactive Contact Form (Right) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroVisual } from "./hero-visual";
import { personalData, socialLinks } from "@/data";
import { FileDown, ArrowRight, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";

export function Hero() {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "github":
        return <Github className="w-4 h-4" />;
      case "linkedin":
        return <Linkedin className="w-4 h-4" />;
      case "mail":
        return <Mail className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <section id="hero" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      {/* Subtle background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-secondary/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio & Calls to Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-mono text-primary">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{personalData.availability.text}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-primary to-violet-500">
                  {personalData.name}
                </span>
                .
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-muted-foreground flex flex-wrap items-center gap-2">
                <span>{personalData.title}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono font-normal">
                  Java &amp; TypeScript
                </span>
              </p>
            </div>

            {/* Tagline & Elevator pitch */}
            <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-sans">
              {personalData.tagline}
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
              Specialized in engineering robust backend microservices with{" "}
              <strong className="text-foreground font-semibold">Java 21 &amp; Spring Boot</strong>, and reactive, high-performance web systems with{" "}
              <strong className="text-foreground font-semibold">Next.js 14, React 18 &amp; Node.js</strong>. Focused on clean architecture, database reliability, and scalable API design.
            </p>

            {/* Location & Ecosystem Chips */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {personalData.location}
              </span>
              <span>•</span>
              <Badge variant="java">Java Full Stack</Badge>
              <Badge variant="typescript">TypeScript Full Stack</Badge>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button asChild variant="default" size="md" className="font-mono text-xs sm:text-sm shadow-md w-full sm:w-auto">
                <a href="#projects">
                  Explore My Projects
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>

              <Button asChild variant="outline" size="md" className="font-mono text-xs sm:text-sm w-full sm:w-auto">
                <a href={personalData.resumePdfPath} download="Uday_Badhe_Resume.pdf">
                  <FileDown className="w-4 h-4 mr-2 text-primary" />
                  Download Resume
                </a>
              </Button>

              <Button asChild variant="ghost" size="md" className="font-mono text-xs sm:text-sm text-muted-foreground hover:text-foreground w-full sm:w-auto">
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            {/* Quick Social Badges */}
            <div className="pt-3 flex items-center gap-3 border-t border-border/60">
              <span className="text-xs text-muted-foreground font-mono">Connect:</span>
              <div className="flex items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="flex items-center justify-center w-8 h-8 rounded-lg border border-border bg-card/60 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    aria-label={`${link.name}: ${link.label}`}
                    title={link.name}
                  >
                    {getSocialIcon(link.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Code Editor Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

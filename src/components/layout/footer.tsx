import Link from "next/link";
import { Container } from "@/components/ui/container";
import { personalData, socialLinks } from "@/data";
import { Github, Linkedin, Mail, ArrowUpRight, Terminal } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "github":
        return <Github className="w-4 h-4" />;
      case "linkedin":
        return <Linkedin className="w-4 h-4" />;
      case "mail":
        return <Mail className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-border bg-card/40 text-card-foreground mt-20 transition-colors">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <Link
              href="#hero"
              className="inline-flex items-center gap-2 font-mono text-lg font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 text-primary font-bold text-xs">
                UB
              </span>
              <span>
                Uday<span className="text-primary">.dev</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {personalData.tagline}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-1">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>Full Stack Developer — Pune, Maharashtra, India</span>
            </div>
          </div>

          {/* Core Ecosystems */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              Core Ecosystems
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Java 21, Spring Boot, Spring Security</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>Next.js 14, React 18, Node.js</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>PostgreSQL, Redis, Docker, Cloud</span>
              </li>
            </ul>
          </div>

          {/* Social Links & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h4>
            <div className="flex flex-col space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded py-0.5"
                  aria-label={`${link.name}: ${link.label}`}
                >
                  <span className="p-1 rounded bg-muted/60 text-muted-foreground group-hover:text-primary">
                    {getSocialIcon(link.icon)}
                  </span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Uday Badhe. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built with Next.js 14, TypeScript & Tailwind CSS</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

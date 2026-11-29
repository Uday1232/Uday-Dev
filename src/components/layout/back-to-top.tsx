"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-40 transition-all duration-300 pointer-events-none",
        isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4"
      )}
    >
      <Button
        variant="outline"
        size="icon"
        onClick={scrollToTop}
        className="w-10 h-10 rounded-full shadow-lg border-border/80 bg-card/90 backdrop-blur-md text-foreground hover:text-primary hover:border-primary/50 transition-all"
        aria-label="Scroll to top of page"
        title="Scroll to top"
      >
        <ArrowUp className="w-4 h-4" />
      </Button>
    </div>
  );
}

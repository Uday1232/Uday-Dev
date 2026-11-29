import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";

export interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={cn("space-y-3 mb-10 sm:mb-12", isCenter ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl", className)}>
      {badge && (
        <div className={isCenter ? "flex justify-center" : ""}>
          <Badge variant="default" className="text-xs uppercase tracking-wider font-mono">
            {badge}
          </Badge>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

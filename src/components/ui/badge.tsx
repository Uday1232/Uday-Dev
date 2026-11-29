import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "accent" | "java" | "typescript" | "success";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles = {
    default: "bg-primary/10 text-primary border-primary/25",
    secondary: "bg-secondary/10 text-secondary border-secondary/25",
    outline: "border-border text-foreground bg-transparent",
    accent: "bg-muted text-muted-foreground border-border",
    java: "bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/25",
    typescript: "bg-blue-500/10 text-blue-500 dark:text-blue-400 border-blue-500/25",
    success: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/25",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors font-mono tracking-tight",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

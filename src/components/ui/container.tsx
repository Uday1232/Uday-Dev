import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "main" | "header" | "footer";
  size?: "default" | "narrow" | "wide" | "full";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ as: Component = "div", size = "default", className, ...props }, ref) => {
    const sizeStyles = {
      narrow: "max-w-4xl",
      default: "max-w-6xl",
      wide: "max-w-7xl",
      full: "max-w-full",
    };

    return (
      <Component
        ref={ref}
        className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeStyles[size], className)}
        {...props}
      />
    );
  }
);
Container.displayName = "Container";

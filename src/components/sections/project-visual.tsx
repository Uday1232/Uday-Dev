import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  projectId: string;
  title?: string;
  className?: string;
}

const PROJECT_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  smarthire: {
    src: "/images/projects/smarthire.svg",
    alt: "SmartHire AI recruitment dashboard interface preview",
  },
  storepulse: {
    src: "/images/projects/storepulse.svg",
    alt: "StorePulse real-time POS terminal & inventory dashboard preview",
  },
  "hotel-automation-system": {
    src: "/images/projects/hotel-automation-system.svg",
    alt: "Hotel Automation System front-desk reservation grid preview",
  },
  restaurantos: {
    src: "/images/projects/restaurantos.svg",
    alt: "RestaurantOS kitchen display system and QR ordering preview",
  },
};

export function ProjectVisual({ projectId, title, className }: ProjectVisualProps) {
  const imageInfo = PROJECT_IMAGE_MAP[projectId] || {
    src: `/images/projects/${projectId}.svg`,
    alt: `${title || projectId} preview`,
  };

  return (
    <div
      className={cn(
        "relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border/80 bg-card shadow-inner group-hover:border-primary/40 transition-all duration-300",
        className
      )}
    >
      <Image
        src={imageInfo.src}
        alt={imageInfo.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        priority={projectId === "smarthire" || projectId === "storepulse"}
      />
    </div>
  );
}

"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal, Check, Copy } from "lucide-react";
import { personalData } from "@/data";

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = React.useState(false);

  const codeSnippet = `interface DeveloperProfile {
  readonly name: string;
  readonly title: string;
  readonly location: string;
  readonly ecosystems: string[];
  readonly status: string;
}

export const uday: DeveloperProfile = {
  name: "${personalData.name}",
  title: "${personalData.title}",
  location: "${personalData.location}",
  ecosystems: [
    "Java 21 / Spring Boot / Spring Security",
    "Next.js 14 / TypeScript / Node.js"
  ],
  status: "Open to opportunities"
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  return (
    <motion.div {...animationProps} className="w-full max-w-lg mx-auto lg:max-w-none">
      <div className="relative rounded-2xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-xl overflow-hidden group hover:border-primary/40 transition-colors">
        {/* Top Window Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-muted/40 border-b border-border/80 text-xs font-mono select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-muted-foreground flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              uday.config.ts
            </span>
          </div>
          <button
            onClick={copyCode}
            className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
            title="Copy code snippet"
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="p-3.5 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-relaxed overflow-x-auto text-muted-foreground">
          <div>
            <span className="text-purple-400">interface</span>{" "}
            <span className="text-amber-300">DeveloperProfile</span> &#123;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-blue-400">readonly</span> name: <span className="text-emerald-400">string</span>;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-blue-400">readonly</span> title: <span className="text-emerald-400">string</span>;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-blue-400">readonly</span> location: <span className="text-emerald-400">string</span>;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-blue-400">readonly</span> ecosystems: <span className="text-emerald-400">string[]</span>;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-blue-400">readonly</span> status: <span className="text-emerald-400">string</span>;
          </div>
          <div>&#125;</div>
          <div className="my-2 border-t border-border/40" />
          <div>
            <span className="text-purple-400">export const</span>{" "}
            <span className="text-blue-300">uday</span>:{" "}
            <span className="text-amber-300">DeveloperProfile</span> = &#123;
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-slate-300">name</span>:{" "}
            <span className="text-emerald-300">&quot;{personalData.name}&quot;</span>,
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-slate-300">title</span>:{" "}
            <span className="text-emerald-300">&quot;{personalData.title}&quot;</span>,
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-slate-300">location</span>:{" "}
            <span className="text-emerald-300">&quot;{personalData.location}&quot;</span>,
          </div>
          <div className="pl-3 sm:pl-4">
            <span className="text-slate-300">ecosystems</span>: [
          </div>
          <div className="pl-6 sm:pl-8 text-emerald-300">
            &quot;Java 21 / Spring Boot / Spring Security&quot;,
          </div>
          <div className="pl-6 sm:pl-8 text-emerald-300">
            &quot;Next.js 14 / TypeScript / Node.js&quot;,
          </div>
          <div className="pl-3 sm:pl-4">],</div>
          <div className="pl-3 sm:pl-4">
            <span className="text-slate-300">status</span>:{" "}
            <span className="text-amber-300">&quot;Open to Opportunities&quot;</span>,
          </div>
          <div>&#125;;</div>
        </div>

        {/* Status footer pill */}
        <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-muted/20 border-t border-border/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Java &amp; TypeScript • Pune, IN</span>
          </div>
          <span className="text-primary text-[10px] sm:text-[11px] font-semibold">B.E. Comp (7.91 CGPA)</span>
        </div>
      </div>
    </motion.div>
  );
}

# Uday.dev — Workspace Rules & Architecture Guidelines

## 1. Personal Brand & Positioning
- **Website Name:** Uday.dev
- **Developer:** Uday Badhe (Full Stack Developer — Pune, Maharashtra, India)
- **Tagline:** "Building scalable applications. Learning continuously. Creating meaningful solutions."
- **Core Ecosystems:** Java Full Stack (Java, Spring Boot) & JavaScript/TypeScript Full Stack (React, Next.js, Node.js).

## 2. Strict Honesty & Data Guardrails
- **NEVER fabricate** professional experience, certifications, course completion dates, project metrics/statistics, GitHub URLs, or live demo links.
- Always read `@docs/resume.md` and `@docs/projects.md` before populating any content.
- If information is missing, use a clear placeholder (e.g., `TBD` or `Coming Soon`) rather than inventing data.
- Keep **Certifications** strictly separate from **Learning Resources / Courses**. Never list a course as a certification unless verified in `@docs/resume.md`.
- Only display skills supported by actual resume/project context. Never use arbitrary skill percentage bars.

## 3. Tech Stack (No Unnecessary Dependencies)
- **Framework:** Next.js (App Router), React, TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS, shadcn/ui, Lucide React
- **Animations:** Framer Motion (subtle only), CSS transitions, reduced-motion support
- **Forms & Validation:** React Hook Form + Zod
- **Email:** Resend (server-side only, via environment variables; show clear setup instructions if credentials are missing)
- **Deployment:** Vercel

## 4. Design System
- **Theme:** Dark mode default + Light mode toggle.
- **Colors:** Deep navy / near-black primary background, slightly lighter dark surface for cards, electric blue primary accent, subtle violet secondary accent, high-contrast white and muted grey text, minimal borders.
- **Style:** Clean, minimalist SaaS/engineering aesthetic.
- **AVOID:** Gaming aesthetics, excessive glows/gradients, oversized headings, generic stock photos, random human portraits (use a developer/code visual or UB initials), decorative non-functional buttons.

## 5. Architecture & Content Management
- Use **Server Components by default**; use `'use client'` only where interactivity is required.
- Centralize all content in typed files under `src/data/`:
  `personal.ts`, `skills.ts`, `projects.ts`, `education.ts`, `experience.ts`, `learning.ts`, `resources.ts`, `certifications.ts`, `social-links.ts`.
- Never hardcode repeated content inside UI components.
- Ensure semantic HTML, keyboard accessibility, `next/image` optimization, SEO/Open Graph metadata, UB initials favicon, and a custom 404 page.

## 6. Phased Workflow Rule
- Execute **one phase at a time** (Phases 1–7).
- At the end of every phase:
  1. Summarize what was implemented.
  2. List created/modified files.
  3. Report any remaining issues.
  4. Verify the app builds/runs with zero TypeScript or lint errors.
  5. **Wait for user approval** before starting the next phase.
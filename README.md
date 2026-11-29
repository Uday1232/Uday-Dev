# Uday.dev — Full Stack Developer Portfolio

> **"Building scalable applications. Learning continuously. Creating meaningful solutions."**

A production-ready, minimalist SaaS-inspired portfolio for **Uday Badhe**, Full Stack Developer based in Pune, Maharashtra, India. Engineered with **Next.js 14 App Router**, **TypeScript** (strict mode), and **Tailwind CSS**, adhering to the architectural principles of Server Components by default, zero data fabrication, and type-safe centralized content management.

---

## 🌟 Core Ecosystems

1. **Java Full Stack Ecosystem:**
   - **Backend:** Java 21, Spring Boot 4.x / Spring AI 2.0, Spring Security, Spring Data JPA, Hibernate, Flyway
   - **Security & APIs:** JWT Authentication, Role-Based Access Control (RBAC), OAuth2 Client, RESTful API design
   - **Databases & DevOps:** PostgreSQL, Docker, AWS EC2, Postman, Razorpay Payment Gateway

2. **JavaScript / TypeScript Full Stack Ecosystem:**
   - **Frontend:** Next.js 14 (App Router), React 18, Tailwind CSS, Material UI (MUI v5), TanStack React Query, Lucide Icons
   - **Backend & Real-Time:** Node.js, Express.js, Socket.IO (WebSockets), Prisma ORM, Redis (caching)
   - **Quality & Safety:** Zod validation, Jest & Supertest (42 automated test cases), row-level database locking (`SELECT ... FOR UPDATE`)

---

## 📁 Architecture & Directory Structure

```text
UDAY-DEV/
├── .env.example                      # Environment variables template (Resend, Site URL)
├── .gitignore                        # Git exclusion rules
├── AGENTS.md                         # Workspace rules, brand guidelines & architecture rules
├── next.config.mjs                   # Next.js build configuration (images, platform check)
├── package.json                      # Project dependencies & scripts
├── postcss.config.mjs                # PostCSS plugins
├── tailwind.config.ts                # Tailwind CSS configuration with Uday.dev design tokens
├── tsconfig.json                     # Strict TypeScript configuration (@/* path aliases)
├── docs/                             # Verified resume and project reference files
│   ├── resume.md                     # Extracted verified resume facts
│   ├── projects.md                   # Extracted verified project facts
│   ├── Uday_Badhe_Java.pdf           # Primary resume document
│   └── Uday_Badhe_JavaScript.pdf     # Secondary resume document
├── public/
│   ├── favicon.svg                   # Custom UB monogram SVG favicon
│   └── resume/
│       └── Uday_Badhe_Resume.pdf     # Direct downloadable resume PDF
├── scripts/
│   ├── patch-fs.js                   # Cross-platform Windows exFAT readlink normalizer
│   └── live-qa-test.js               # Automated 12-test live HTTP QA suite
└── src/
    ├── app/
    │   ├── api/contact/route.ts      # Server-side Zod validation & Resend email API
    │   ├── projects/[slug]/page.tsx  # Dynamic SSG project case study pages
    │   ├── globals.css               # Design system CSS variables (Dark mode default)
    │   ├── layout.tsx                # Root layout with Navbar, Footer, and ThemeProvider
    │   ├── not-found.tsx             # Custom accessible 404 page
    │   ├── page.tsx                  # Single-page portfolio assembly
    │   ├── robots.ts                 # Dynamic robots.txt generation
    │   └── sitemap.ts                # Dynamic sitemap.xml generation
    ├── components/
    │   ├── layout/                   # Navbar, Footer, ThemeToggle, BackToTop
    │   ├── sections/                 # Hero, About, Skills, Projects, Experience, Learning, Certs, Contact
    │   ├── ui/                       # Reusable primitives: Button, Badge, Card, SectionHeader, Container
    │   └── theme-provider.tsx        # next-themes provider wrapper
    ├── data/                         # Centralized typed data files (Strict Honesty)
    │   ├── personal.ts               # Bio, contact, ecosystems, and availability
    │   ├── social-links.ts           # GitHub, LinkedIn, Email
    │   ├── skills.ts                 # Categorized technical capabilities
    │   ├── projects.ts               # Verified production projects & case studies
    │   ├── experience.ts             # Professional internship experience
    │   ├── education.ts              # Degree, college, CGPA, and schooling
    │   ├── certifications.ts         # Verified earned credentials (empty state ready)
    │   ├── learning.ts               # Active learning roadmap & study notes
    │   ├── resources.ts              # Curated authoritative engineering resources
    │   └── index.ts                  # Barrel export
    ├── lib/
    │   └── utils.ts                  # Utility functions (cn clsx/tailwind-merge helper)
    └── types/
        └── index.ts                  # Global TypeScript interfaces
```

---

## 🛠️ How to Update Portfolio Content

All content across the entire application is strictly managed through typed files under `src/data/*.ts`. **Never hardcode repeated content directly in UI components.**

### 1. Projects (`src/data/projects.ts`)
To add a new project or update an existing one:
```typescript
{
  id: 'new-project-slug',
  title: 'Project Title',
  subtitle: 'Concise Technical Subtitle',
  category: 'Java Full Stack' | 'JavaScript / TypeScript' | 'AI-Based Projects' | 'Backend Development',
  ecosystem: 'Java' | 'TypeScript',
  shortDescription: '1–2 sentence description of the system.',
  problemStatement: 'The operational or technical problem solved.',
  solutionArchitecture: 'Architecture breakdown and persistence model.',
  keyFeatures: ['Feature 1', 'Feature 2', 'Feature 3'],
  challengesAndSolutions: [
    { challenge: 'Specific technical challenge', solution: 'The exact architectural solution implemented' }
  ],
  techStack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
  githubUrl: 'https://github.com/Uday1232/...', // or null if private client repo
  liveDemoUrl: 'https://...',                    // or null if TBD
  featured: true,
  order: 5,
}
```
*Adding a project automatically updates the homepage showcase, category filters, and generates a pre-rendered static case study page at `/projects/[slug]` with dynamic Open Graph metadata.*

### 2. Certifications (`src/data/certifications.ts`)
Per strict honesty rules in `AGENTS.md`, only verified, earned credentials should be listed here:
```typescript
export const certificationsData: CertificationItem[] = [
  {
    id: 'aws-certified-developer',
    title: 'AWS Certified Developer — Associate',
    issuingOrg: 'Amazon Web Services',
    issueDate: 'March 2025',
    credentialId: 'AWS-DEV-12345678',
    verificationUrl: 'https://aws.amazon.com/verification/...',
    category: 'Cloud & DevOps',
    skills: ['AWS EC2', 'AWS RDS', 'S3', 'Docker'],
  },
];
```
*When `certificationsData` is populated, the section automatically switches from the verified empty state to an interactive filterable gallery with accessible modal inspection.*

### 3. Skills (`src/data/skills.ts`)
Add or update skills with real project contexts:
```typescript
{ name: 'Apache Kafka', highlighted: true, context: 'Event streaming and asynchronous task queues' }
```
*(No arbitrary percentage bars — skills are grounded in verified context).*

### 4. Learning Roadmap & Resources (`src/data/learning.ts` & `src/data/resources.ts`)
- Update `learningData` to reflect active milestones (`In Progress`, `Planned`, `Completed`).
- Update `resourcesData` with official documentation and authoritative engineering references.

---

## 💻 Local Development

### Prerequisites
- **Node.js:** `v18.17+` or `v20+` or `v22+` (Tested on `v22.14.0`)
- **Package Manager:** `npm` (v10+)

### 1. Clone & Install
```bash
git clone https://github.com/Uday1232/Portfolio.git
cd UDAY-DEV
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env.local
```
*(Optional: Configure `RESEND_API_KEY` in `.env.local` to enable live contact form email forwarding. If omitted, the contact form operates safely in transparent preview mode).*

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build & Production Preview
```bash
npm run build
npm run start
```

### 5. Automated Testing & Quality Checks
```bash
# Type check
npx tsc --noEmit

# Lint check
npm run lint

# Automated live HTTP route test suite
node scripts/live-qa-test.js
```

---

## 🚀 Step-by-Step Vercel Deployment

Deploying **Uday.dev** to Vercel takes less than two minutes:

### 1. Push to GitHub
Ensure all changes are committed and pushed to your GitHub repository:
```bash
git add .
git commit -m "feat: complete production portfolio for Uday.dev"
git push origin main
```

### 2. Import into Vercel
1. Log in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **"Add New..."** > **"Project"**.
3. Select your repository (`Portfolio` or `UDAY-DEV`).

### 3. Build & Project Settings
Vercel automatically detects Next.js:
- **Framework Preset:** Next.js
- **Root Directory:** `./` (or leave default)
- **Build Command:** `npm run build` (or leave default `next build`)
- **Output Directory:** `.next`
- **Install Command:** `npm install`

### 4. Configure Environment Variables
Under the **Environment Variables** section, add:
* `RESEND_API_KEY`: Your live key from [resend.com](https://resend.com) (e.g., `re_abc123...`)
* `CONTACT_EMAIL`: `udaybadhe2004@gmail.com`
* `NEXT_PUBLIC_SITE_URL`: Your custom domain or Vercel URL (e.g., `https://uday-dev.vercel.app`)

### 5. Deploy
Click **"Deploy"**. Vercel will build all static pages and deploy the global edge network in seconds.

---

## 📄 License & Attribution

Designed and developed by **Uday Badhe** © 2026. All rights reserved.  
Built with Next.js, React, TypeScript, and Tailwind CSS.

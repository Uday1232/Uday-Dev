import { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages used for backend logic, system programming, and frontend applications',
    skills: [
      { name: 'Core Java (Java 21)', highlighted: true, context: 'SmartHire, Hotel Automation, Intern backend modules' },
      { name: 'TypeScript', highlighted: true, context: 'StorePulse 100% strict type coverage, Next.js 14 POS' },
      { name: 'JavaScript (ES6+)', highlighted: true, context: 'RestaurantOS, React applications, Node.js APIs' },
      { name: 'SQL', highlighted: true, context: 'PostgreSQL complex queries, indexing, CTEs, row-level locking' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    description: 'Server frameworks, authentication architectures, and API design',
    skills: [
      { name: 'Spring Boot', highlighted: true, context: 'Enterprise hiring drives, modular REST architectures' },
      { name: 'Spring Security', highlighted: true, context: 'JWT filters, RBAC guards, Google OAuth2 sign-in' },
      { name: 'Spring Data JPA / Hibernate', highlighted: true, context: 'Relational entity mappings and optimized query methods' },
      { name: 'Node.js & Express.js', highlighted: true, context: 'High-throughput event servers, RESTful endpoints' },
      { name: 'Socket.IO (WebSockets)', highlighted: true, context: 'Store-scoped real-time order state broadcasts' },
      { name: 'JWT & RBAC Security', highlighted: true, context: 'Multi-role authentication, refresh tokens, bcrypt hashing' },
      { name: 'RESTful API Design', highlighted: true, context: 'HTTP status codes, structured JSON payloads, idempotency' },
      { name: 'Zod Validation', highlighted: false, context: 'Strict runtime payload schema validation' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    description: 'Reactive client interfaces, component libraries, and state management',
    skills: [
      { name: 'Next.js 14 (App Router)', highlighted: true, context: 'Server Components, dynamic routes, POS UI' },
      { name: 'React.js (React 18)', highlighted: true, context: 'Interactive portals for SmartHire, RestaurantOS, StorePulse' },
      { name: 'Tailwind CSS', highlighted: true, context: 'Utility-first minimalist SaaS responsive styling' },
      { name: 'Material UI (MUI v5)', highlighted: false, context: 'Component library in SmartHire & StorePulse' },
      { name: 'TanStack React Query', highlighted: true, context: 'Client cache invalidation synchronized with WebSockets' },
      { name: 'HTML5 & CSS3', highlighted: false, context: 'Semantic layout, responsive grid and flexbox designs' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases & ORMs',
    description: 'Data persistence, relational schema management, transactions, and caching',
    skills: [
      { name: 'PostgreSQL', highlighted: true, context: 'Transactions, row-level locks, JSONB aggregations, B-Tree indexes' },
      { name: 'Redis', highlighted: true, context: 'Sub-millisecond analytics caching with 10-minute TTL' },
      { name: 'Prisma ORM', highlighted: true, context: 'Type-safe database client and multi-table transactions' },
      { name: 'MySQL', highlighted: false, context: 'Relational data queries, joins, and indexing' },
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud & DevOps',
    description: 'Containerization, cloud infrastructure, deployment, and version control',
    skills: [
      { name: 'Docker & Docker Compose', highlighted: true, context: 'Multi-stage builds, isolated local database & app orchestration' },
      { name: 'AWS (EC2, RDS, S3)', highlighted: true, context: 'Production hosting for Hotel Automation System backend' },
      { name: 'Vercel & Render', highlighted: true, context: 'Continuous deployment for Next.js frontend and Express backend' },
      { name: 'Git & GitHub', highlighted: true, context: 'Feature branching, version control, and team workflows' },
    ],
  },
  {
    id: 'tools-integrations',
    category: 'Tools & Integrations',
    description: 'APIs, testing frameworks, payment gateways, and development utilities',
    skills: [
      { name: 'Google Gemini AI API', highlighted: true, context: 'AI resume parsing and interview question generation' },
      { name: 'Razorpay Payment Gateway', highlighted: true, context: 'Webhook signature verification and idempotent checkout' },
      { name: 'Flyway', highlighted: true, context: 'Automated database schema migrations on Spring Boot startup' },
      { name: 'Jest & Supertest', highlighted: true, context: '42 automated tests for auth, RBAC, and concurrency' },
      { name: 'Postman', highlighted: false, context: 'API contract testing and mock request collections' },
    ],
  },
];

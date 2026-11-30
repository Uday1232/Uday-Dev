import { LearningItem, TechnicalNote } from '@/types';

export const learningData: LearningItem[] = [
  {
    id: 'system-design',
    topic: 'System Design & High-Scalability Architectures',
    category: 'Distributed Systems',
    status: 'In Progress',
    startDate: 'October 2024',
    description:
      'Deepening practical knowledge in distributed caching hierarchies (Redis L1/L2), horizontal database sharding, asynchronous message brokers (Kafka/RabbitMQ), and CAP theorem tradeoffs.',
    relatedTech: ['System Design', 'Redis', 'Kafka', 'PostgreSQL Sharding', 'Microservices'],
  },
  {
    id: 'ai-engineering',
    topic: 'AI Engineering (Currently Learning)',
    category: 'Generative AI & LLMs',
    status: 'In Progress',
    startDate: 'November 2024',
    description:
      'Active learning track referencing Udemy: "Complete Generative AI Course With Langchain and Huggingface". Focused on integrating LLMs into backend applications, designing RAG pipelines with vector databases, and orchestrating autonomous AI agent workflows using LangChain and Spring AI.',
    relatedTech: ['LLMs', 'Prompt Engineering', 'RAG', 'Vector Databases', 'AI Agents', 'Spring AI / Python'],
  },
  {
    id: 'k8s-cloud',
    topic: 'Advanced Container Orchestration & Kubernetes',
    category: 'Cloud & Infrastructure',
    status: 'Planned',
    startDate: 'January 2025',
    description:
      'Planning deep dives into Kubernetes pod lifecycle, multi-container deployments, Helm charts, ingress controllers, and automated CI/CD deployment pipelines on AWS.',
    relatedTech: ['Kubernetes', 'Docker', 'AWS EKS', 'GitHub Actions', 'Helm'],
  },
  {
    id: 'db-internals',
    topic: 'Database Internals & Storage Engines',
    category: 'Database Engineering',
    status: 'In Progress',
    startDate: 'September 2024',
    description:
      'Studying B-Tree and LSM-tree storage structures, WAL (Write-Ahead Logging), MVCC concurrency control mechanisms, and row-level locking behavior in PostgreSQL.',
    relatedTech: ['PostgreSQL', 'MVCC', 'B-Tree Indexes', 'Row-Level Locking', 'WAL'],
  },
];

export const technicalNotesData: TechnicalNote[] = [
  {
    id: 'row-level-locking',
    title: 'PostgreSQL Row-Level Locking (SELECT ... FOR UPDATE)',
    category: 'Database Concurrency',
    summary:
      'Guarantees strict isolation and eliminates race conditions during concurrent status transitions without locking the entire table.',
    keyPoints: [
      'Used in StorePulse to prevent double-processing when order status changes simultaneously from POS and kitchen terminals.',
      'Must be executed inside an explicit atomic transaction (Prisma $transaction / Spring @Transactional).',
      'Pairs with SKIP LOCKED or NOWAIT in high-throughput worker queue patterns to prevent thread starvation.',
    ],
    relatedTech: ['PostgreSQL', 'Prisma ORM', 'Concurrency Control'],
  },
  {
    id: 'jwt-rbac',
    title: 'JWT Authentication & Role-Based Access Control',
    category: 'Security Architecture',
    summary:
      'Stateless authentication combined with cryptographic signature verification and route-level authorization guards.',
    keyPoints: [
      'Short-lived access tokens (15m) paired with rotating refresh tokens stored in secure, HttpOnly cookies.',
      'Spring Security OncePerRequestFilter extracting claims and populating SecurityContextHolder.',
      'Granular role hierarchy: SuperAdmin > Store/Company Admin > Operator/Customer.',
    ],
    relatedTech: ['Spring Security', 'JWT', 'bcrypt', 'OAuth2'],
  },
  {
    id: 'api-idempotency',
    title: 'REST API Idempotency & Webhook Verification',
    category: 'API Engineering',
    summary:
      'Ensuring network retries and duplicate webhooks cannot create duplicate charges or reservations.',
    keyPoints: [
      'Implemented in Hotel Automation System with Razorpay cryptographic signature verification.',
      'Idempotency key recorded in database; subsequent requests with same key return original cached response.',
      'Strict HTTP semantics: PUT and DELETE are naturally idempotent; POST requires dedicated idempotency tracking.',
    ],
    relatedTech: ['REST APIs', 'Razorpay', 'Spring Boot', 'Spring Data JPA'],
  },
  {
    id: 'rsc-architecture',
    title: 'React Server Components vs Client Components',
    category: 'Frontend Architecture',
    summary:
      'Minimizing client bundle size by rendering data-heavy components on the server and passing serializable props.',
    keyPoints: [
      'Server Components execute exclusively on the server, accessing databases/data files without client hydration overhead.',
      "Client Components ('use client') should be pushed to the leaves of the tree where interactivity is needed.",
      'Composition pattern: Server Components can pass children or serializable props to Client Components.',
    ],
    relatedTech: ['Next.js 14', 'React 18', 'App Router', 'TypeScript'],
  },
];

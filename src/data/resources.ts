import { ResourceItem } from '@/types';

export const resourcesData: ResourceItem[] = [
  {
    id: 'spring-framework-docs',
    title: 'Spring Framework Reference Documentation',
    technology: 'Spring Boot',
    platform: 'Official Documentation',
    type: 'Documentation',
    url: 'https://docs.spring.io/spring-framework/reference/',
    creator: 'Spring by VMware',
    description:
      'The comprehensive authoritative guide for dependency injection, bean scopes, transaction management, and Spring MVC / REST controllers.',
  },
  {
    id: 'spring-security-docs',
    title: 'Spring Security Architecture & OAuth2 Guides',
    technology: 'Java',
    platform: 'Official Documentation',
    type: 'Documentation',
    url: 'https://docs.spring.io/spring-security/reference/',
    creator: 'Spring Security Team',
    description:
      'Essential reference for filter chains, AuthenticationManager, SecurityContextHolder, JWT filters, and OAuth2 Client integration.',
  },
  {
    id: 'nextjs-app-router',
    title: 'Next.js 14 App Router Documentation',
    technology: 'Next.js',
    platform: 'Vercel Docs',
    type: 'Documentation',
    url: 'https://nextjs.org/docs/app',
    creator: 'Vercel Team',
    description:
      'Complete reference for Server Components, server actions, route handlers, metadata API, streaming SSR, and build optimization.',
  },
  {
    id: 'typescript-handbook',
    title: 'The TypeScript Handbook',
    technology: 'TypeScript',
    platform: 'Official Documentation',
    type: 'Documentation',
    url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    creator: 'Microsoft TypeScript Team',
    description:
      'In-depth guide for strict type safety, generics, union types, discriminated unions, utility types, and module resolution.',
  },
  {
    id: 'prisma-docs',
    title: 'Prisma ORM & PostgreSQL Guides',
    technology: 'Databases',
    platform: 'Prisma Docs',
    type: 'Documentation',
    url: 'https://www.prisma.io/docs',
    creator: 'Prisma Team',
    description:
      'Best practices for relational schema modeling, composite B-Tree indexes, multi-table transactions, and raw SQL queries.',
  },
  {
    id: 'postgres-manual',
    title: 'PostgreSQL 16 Official Documentation',
    technology: 'Databases',
    platform: 'PostgreSQL Global Development Group',
    type: 'Documentation',
    url: 'https://www.postgresql.org/docs/current/',
    creator: 'PostgreSQL Community',
    description:
      'Authoritative manual covering MVCC, explicit row-level locking (FOR UPDATE / SHARE), query optimization via EXPLAIN ANALYZE, and JSONB operations.',
  },
  {
    id: 'system-design-primer',
    title: 'The System Design Primer',
    technology: 'System Design',
    platform: 'GitHub / Donna',
    type: 'Guide',
    url: 'https://github.com/donnemartin/system-design-primer',
    creator: 'Donne Martin',
    description:
      'Comprehensive open-source collection of distributed system concepts: caching, CDN, load balancing, sharding, replication, and high availability.',
  },
  {
    id: 'gemini-api-docs',
    title: 'Google Gemini AI API Documentation',
    technology: 'AI / Generative AI',
    platform: 'Google for Developers',
    type: 'Documentation',
    url: 'https://ai.google.dev/docs',
    creator: 'Google DeepMind Team',
    description:
      'Official guides for structured JSON schema prompting, multimodal inputs, context caching, and Spring AI integration.',
  },
  {
    id: 'baeldung-spring',
    title: 'Baeldung Spring Boot & Java Guides',
    technology: 'Java',
    platform: 'Baeldung',
    type: 'Guide',
    url: 'https://www.baeldung.com/',
    creator: 'Eugen Paraschiv',
    description:
      'In-depth practical tutorials on Spring Data JPA, Hibernate performance tuning, Spring Security JWT filters, and Java 21 features.',
  },
];

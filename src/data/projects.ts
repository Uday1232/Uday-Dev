import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: 'smarthire',
    title: 'SmartHire',
    subtitle: 'AI-Powered Hiring & Interview Intelligence Platform',
    category: 'AI-Based Projects',
    ecosystem: 'Java',
    shortDescription:
      'A full-stack recruitment intelligence platform built with Java 21, Spring Boot, React, and Google Gemini AI to automate resume parsing, question generation, and multi-round hiring workflows.',
    problemStatement:
      'Traditional recruitment processes rely on disjointed spreadsheets and manual resume screenings, which leads to slow hiring cycles, inconsistent evaluation criteria, and excessive administrative overhead across multi-round interview drives.',
    solutionArchitecture:
      'Architected a modular client-server system featuring a React.js (MUI) frontend and a Spring Boot backend following RESTful API principles. Secured with 3-tier Role-Based Access Control (Super Admin, Company Admin, Interviewer) powered by Spring Security, JWT, and Google OAuth2. Connected to Google Gemini AI via Spring AI for automated candidate profile extraction from PDF/DOCX resumes and dynamically generated interview questions tailored to round difficulty. Managed PostgreSQL relational schemas using Spring Data JPA, with Flyway managing startup database migrations.',
    keyFeatures: [
      'Full-stack hiring drive management with configurable interview rounds and pipeline stages.',
      'Bulk candidate import via Excel file parsing (Apache POI) and structured resume ingestion (Apache PDFBox).',
      'AI-assisted candidate resume parsing and structured profile extraction using Google Gemini AI.',
      'Automated interview question generation tailored to round type and difficulty level.',
      'Live interview evaluation interface with real-time scoring, verdicts, and AI-assisted candidate ranking.',
      'Multi-company management enabling Super Admins to manage organizations and company admins.',
      'Automated database migrations using Flyway on startup.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Unstructured candidate resume formats causing inconsistent manual data entry.',
        solution:
          'Integrated Google Gemini AI with structured JSON prompts alongside Apache PDFBox and POI to reliably normalize text into candidate profiles.',
      },
      {
        challenge: 'Complex authorization across multiple roles and administrative scopes.',
        solution:
          'Built granular Spring Security filters with JWT validation and route-level role checks for Super Admin, Company Admin, and Interviewer personas.',
      },
      {
        challenge: 'Database schema evolution consistency across environments.',
        solution:
          'Integrated Flyway for automated startup migrations, ensuring identical PostgreSQL schemas across development and Docker deployment.',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot',
      'React.js',
      'Material UI',
      'PostgreSQL',
      'Spring Data JPA',
      'Spring Security',
      'JWT',
      'Google OAuth2',
      'Google Gemini AI API',
      'Flyway',
      'Docker',
      'Docker Compose',
    ],
    imageUrl: '/images/projects/smarthire.svg',
    githubUrl: 'https://github.com/Uday1232/SmartHire',
    liveDemoUrl: null, // Marked TBD per guardrails
    backendUrl: null,
    featured: true,
    order: 1,
  },
  {
    id: 'storepulse',
    title: 'StorePulse (OrderPulse)',
    subtitle: 'Multi-Store Real-Time POS & Analytics Platform',
    category: 'JavaScript / TypeScript',
    ecosystem: 'TypeScript',
    shortDescription:
      'A production-ready, full-stack multi-store restaurant POS and order management platform built with 100% TypeScript, real-time WebSockets, database row-level locking, and Redis caching.',
    problemStatement:
      'Multi-outlet retail and restaurant chains face race conditions when multiple staff update orders concurrently, slow analytics aggregations across high transaction volumes, and out-of-sync status updates between front-of-house and kitchen displays.',
    solutionArchitecture:
      'Built a 100% TypeScript multi-store architecture with a responsive Next.js 14 App Router frontend deployed on Vercel and an Express.js backend on Render. Concurrency safety is guaranteed using PostgreSQL SELECT ... FOR UPDATE row-level locking within atomic Prisma $transaction blocks. Engineered a real-time event pipeline using store-scoped Socket.IO rooms (store:${store_id}) synchronized with TanStack React Query cache invalidation. Optimized database performance with cursor-based deterministic pagination, B-Tree composite indexes on (store_id, created_at), 500ms debounced search, and Upstash Redis caching with a 10-minute TTL for PostgreSQL JSONB analytics.',
    keyFeatures: [
      'Interactive multi-store POS interface (/pos, /create-order) and real-time orders board with store-specific live filtering.',
      '3-tier RBAC system (SuperAdmin, Store Admin, Customer) secured with JWT tokens and bcrypt password hashing.',
      'Real-time audio and visual alerts (chimes and notification badges) for incoming orders and status updates.',
      'Live analytics dashboard displaying daily order trends, per-store revenue, and Top 5 selling items computed via PostgreSQL jsonb_to_recordset.',
      'PostgreSQL row-level locking preventing race conditions on status updates (verified against concurrent requests).',
      'Automated single-query PostgreSQL CTE transaction for archiving orders older than 30 days into orders_archive.',
      '42 automated Jest and Supertest test cases covering RBAC, auth, schema validation, concurrency, and API routes.',
      'Multi-stage Docker containerization deployed on Vercel, Render, Neon Serverless PostgreSQL, and Upstash Redis.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Order status update race conditions under simultaneous POS operator and kitchen actions.',
        solution:
          'Utilized PostgreSQL SELECT ... FOR UPDATE row-level locking wrapped in atomic Prisma transactions to guarantee serializable consistency.',
      },
      {
        challenge: 'Computationally expensive JSONB aggregations slowing down multi-store admin dashboards.',
        solution:
          'Implemented Upstash Redis caching with 10-minute TTL and automated event-driven cache invalidation on order state transitions.',
      },
      {
        challenge: 'Multi-terminal UI synchronization without periodic polling.',
        solution:
          'Created store-scoped Socket.IO rooms combined with TanStack React Query cache invalidation for instant client re-fetching on order updates.',
      },
    ],
    techStack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Prisma ORM',
      'PostgreSQL',
      'Redis',
      'Socket.IO',
      'TanStack React Query',
      'Material UI',
      'Zod',
      'Jest',
      'Supertest',
      'Docker',
      'Vercel',
      'Render',
    ],
    imageUrl: '/images/projects/storepulse.svg',
    githubUrl: 'https://github.com/Uday1232/OrderPulse',
    liveDemoUrl: 'https://orderpulse-frontend-three.vercel.app',
    backendUrl: 'https://orderpulse-b6de.onrender.com',
    featured: true,
    order: 2,
  },
  {
    id: 'hotel-automation-system',
    title: 'Hotel Automation System',
    subtitle: 'Production Hotel Management & Automation Platform',
    category: 'Java Full Stack',
    ecosystem: 'Java',
    shortDescription:
      'A production-ready, client-based hotel management platform end-to-end with automated room allocation, real-time booking, dynamic pricing, and transactional Razorpay payment processing.',
    problemStatement:
      'Hotel businesses often struggle with booking overlaps, manual check-in friction, payment reconciliation discrepancies, and delayed operational reporting across reservations and housekeeping.',
    solutionArchitecture:
      'Architected a scalable modular backend using Java 21, Spring Boot, and Spring Security, backed by a React.js client interface. Engineered a secure authentication pipeline featuring RBAC, JWT, refresh tokens, and OTP recovery for account security. Integrated Razorpay payment gateway workflows using cryptographic signature verification and idempotency handling to prevent duplicate transactions. Implemented asynchronous processing for background analytics generation and operational alerts. Containerized with Docker and deployed on AWS EC2.',
    keyFeatures: [
      'Automated booking system with real-time room availability calculation and automated room allocation.',
      'Dynamic pricing rules based on seasonality and occupancy demand.',
      'Contactless QR-based guest check-in and in-stay service request management.',
      'Razorpay payment gateway integration with signature verification, idempotency keys, and transactional error handling.',
      'Admin analytics dashboard for real-time tracking of bookings, occupancy rates, and revenue metrics.',
      'Asynchronous background task execution and database query optimization with PostgreSQL and Spring Data JPA.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Preventing double payments and race conditions during simultaneous booking requests.',
        solution:
          'Implemented Razorpay transactional workflows with server-side webhook signature verification and idempotent payment keys.',
      },
      {
        challenge: 'Heavy analytics aggregation impacting transactional database responsiveness.',
        solution:
          'Optimized PostgreSQL indexes, tuned JPA queries, and decoupled analytics calculation through asynchronous processing.',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'React.js',
      'PostgreSQL',
      'Spring Data JPA',
      'JWT',
      'Razorpay',
      'Docker',
      'AWS EC2',
      'REST APIs',
    ],
    imageUrl: '/images/projects/hotel-automation-system.svg',
    githubUrl: null, // Client-based / Private repository per resume
    liveDemoUrl: null, // Marked TBD per guardrails
    backendUrl: null,
    featured: true,
    order: 3,
  },
  {
    id: 'restaurantos',
    title: 'RestaurantOS',
    subtitle: 'Smart Restaurant Management & Billing System',
    category: 'JavaScript / TypeScript',
    ecosystem: 'TypeScript',
    shortDescription:
      'A full-stack restaurant management and billing platform streamlining table management, QR-based digital menus, KOT kitchen workflows, recipe-based inventory deduction, and billing.',
    problemStatement:
      'Small-to-medium restaurants often rely on fragmented paper tickets for kitchen orders and manual inventory tallies, causing communication errors, inaccurate stock levels, and slow table turnover.',
    solutionArchitecture:
      'Full-stack client-server architecture with a React.js single-page application and a modular Express.js REST API backend connected to PostgreSQL. Structured modular design separating routing, controllers, business services, and database persistence layers. Built token-based authentication using JSON Web Tokens (JWT), bcrypt password hashing, and role-based route protection. Designed a recipe-based relational inventory model linking menu items with raw ingredients to automatically decrement stock quantities when orders are processed.',
    keyFeatures: [
      'QR-based table ordering with unique table tokens and direct digital menu access.',
      'Real-time table management and occupancy status tracking.',
      'Kitchen Order Ticket (KOT) workflow coordinating order preparation between floor waitstaff and the kitchen.',
      'Automated ingredient-level inventory deduction using recipe-based stock management.',
      'Comprehensive billing module with automated tax/discount calculations and payment tracking.',
      'SQL-driven admin analytics tracking revenue, order totals, top-selling items, and low-inventory threshold alerts.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Maintaining accurate raw ingredient inventory counts across diverse menu preparations.',
        solution:
          'Created relational mapping between menu items and raw ingredient requirements, executing automatic stock deduction upon order completion.',
      },
      {
        challenge: 'Securing customer table ordering without requiring user registration.',
        solution:
          'Generated unique, time-bound cryptographic table tokens embedded into table QR codes to authenticate guest orders to specific tables.',
      },
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'REST APIs',
      'QR Code',
      'Docker',
    ],
    imageUrl: '/images/projects/restaurantos.svg',
    githubUrl: 'https://github.com/Uday1232/RestaurantOS',
    liveDemoUrl: null, // Marked TBD per guardrails
    backendUrl: null,
    featured: false,
    order: 4,
  },
];

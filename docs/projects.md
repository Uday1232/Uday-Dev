# Uday Badhe  -  Projects Reference

*(Verified information extracted from resume documents and verified GitHub repositories at https://github.com/Uday1232. Missing links and fields marked as TBD.)*

---

## 1. SmartHire  -  AI-Powered Hiring Management Platform
- **Category:** AI-Based Projects / Java Full Stack
- **Short Description:** A full-stack recruitment and interview intelligence platform built with Java 21, Spring Boot, React, and Google Gemini AI to automate resume parsing, question generation, and hiring workflows.
- **Tech Stack:** Java 21, Spring Boot, REST APIs, PostgreSQL 16, Spring Data JPA, React.js, Material UI (MUI v5), Docker, Docker Compose, JWT Authentication, Spring Security, Google OAuth2, Google Gemini AI API (Spring AI), Flyway, Apache POI, Apache PDFBox.
- **Problem Statement:** Traditional recruitment processes rely on disjointed spreadsheets and manual resume screenings, which leads to slow hiring cycles, inconsistent evaluation criteria, and excessive administrative overhead across multi-round interview drives.
- **Solution & Architecture:**
  - Designed a modular client-server architecture with a React.js (MUI) frontend and a Spring Boot backend following RESTful API principles with standard HTTP methods and status codes.
  - Implemented 3-tier Role-Based Access Control (Super Admin, Company Admin, Interviewer) powered by Spring Security, JWT tokens, and Google OAuth2 social sign-in.
  - Integrated Google Gemini AI to automate candidate profile extraction from uploaded PDF/DOCX resumes and dynamically generate context-aware interview questions based on difficulty level and round type.
  - Managed PostgreSQL relational schemas (candidates, companies, interviewers, hiring drives) using Spring Data JPA, with Flyway managing startup database migrations for environment consistency.
- **Key Features:**
  - Full-stack hiring drive management with configurable interview rounds and pipeline stages.
  - Bulk candidate import via Excel file parsing (Apache POI) and structured resume ingestion (Apache PDFBox).
  - AI-assisted candidate resume parsing and structured profile extraction using Google Gemini AI.
  - Automated interview question generation tailored to round type and difficulty level.
  - Live interview evaluation interface with real-time scoring, verdicts, and AI-assisted candidate ranking.
  - Multi-company management enabling Super Admins to manage organizations and company admins.
  - Automated database migrations using Flyway on startup.
- **Challenges & Solutions:**
  - *Challenge:* Unstructured candidate resume formats causing inconsistent manual data entry.
  - *Solution:* Integrated Google Gemini AI with structured JSON prompts alongside Apache PDFBox/POI to reliably parse text and normalize data into candidate profiles.
  - *Challenge:* Complex authorization across multiple roles and administrative scopes.
  - *Solution:* Built granular Spring Security filters with JWT validation and route-level role checks for Super Admin, Company Admin, and Interviewer personas.
- **GitHub URL:** https://github.com/Uday1232/SmartHire
- **Live Demo URL:** TBD

---

## 2. Hotel Automation System  -  Hotel Management and Automation
- **Category:** Java Full Stack / Backend Development
- **Short Description:** A production-ready, client-based hotel management platform end-to-end with automated room allocation, real-time booking, dynamic pricing, and transactional Razorpay payment processing.
- **Tech Stack:** Java 21, Spring Boot, Spring Security, React.js, PostgreSQL, Spring Data JPA, JWT Authentication, Razorpay, Docker, AWS EC2, REST APIs.
- **Problem Statement:** Hotel businesses often struggle with booking overlaps, manual check-in friction, payment reconciliation discrepancies, and delayed operational reporting across reservations and housekeeping.
- **Solution & Architecture:**
  - Architected a scalable modular backend using Java 21, Spring Boot, and Spring Security, backed by a React.js client interface.
  - Engineered a secure authentication pipeline featuring RBAC, JWT, refresh tokens, and OTP recovery for account security.
  - Integrated Razorpay payment gateway workflows using cryptographic signature verification and idempotency handling to prevent duplicate transactions.
  - Implemented asynchronous processing for background analytics generation and operational alerts.
  - Containerized with Docker and deployed on AWS EC2 for high-availability cloud hosting.
- **Key Features:**
  - Automated booking system with real-time room availability calculation and automated room allocation.
  - Dynamic pricing rules based on seasonality and occupancy demand.
  - Contactless QR-based guest check-in and in-stay service request management.
  - Razorpay payment gateway integration with signature verification, idempotency keys, and transactional error handling.
  - Admin analytics dashboard for real-time tracking of bookings, occupancy rates, and revenue metrics.
  - Asynchronous background task execution and database query optimization with PostgreSQL and Spring Data JPA.
- **Challenges & Solutions:**
  - *Challenge:* Preventing double payments and race conditions during simultaneous booking requests.
  - *Solution:* Implemented Razorpay transactional workflows with server-side webhook signature verification and idempotent payment keys.
  - *Challenge:* Heavy analytics aggregation impacting transactional database responsiveness.
  - *Solution:* Optimized PostgreSQL indexes, tuned JPA queries, and decoupled analytics calculation through asynchronous processing.
- **GitHub URL:** TBD *(Client-based / Private project)*
- **Live Demo URL:** TBD

---

## 3. StorePulse (OrderPulse)  -  Multi-Store POS and Analytics Platform
- **Category:** JavaScript / TypeScript Full Stack
- **Short Description:** A production-ready, full-stack multi-store restaurant POS and order management platform built with 100% TypeScript, real-time WebSockets, database row-level locking, and Redis caching.
- **Tech Stack:** Next.js 14 (App Router), React 18, TypeScript (100% strict mode), Node.js (v20+), Express.js, Prisma ORM, PostgreSQL (Neon Serverless), Redis 7 (Upstash), Socket.IO, TanStack React Query, Material UI (MUI), Zod, Jest, Supertest, Docker, Docker Compose, Vercel, Render.
- **Problem Statement:** Multi-outlet retail and restaurant chains face race conditions when multiple staff update orders concurrently, slow analytics aggregations across high transaction volumes, and out-of-sync status updates between front-of-house and kitchen displays.
- **Solution & Architecture:**
  - Built a 100% TypeScript multi-store architecture with a responsive Next.js 14 App Router frontend deployed on Vercel and an Express.js backend on Render.
  - Eliminated concurrency conflicts using PostgreSQL `SELECT ... FOR UPDATE` row-level locking within atomic Prisma `$transaction` blocks (verified against concurrent requests).
  - Designed a real-time event pipeline using store-scoped Socket.IO rooms (`store:${store_id}`) synchronized with TanStack React Query cache invalidation for instant UI updates without manual refreshes.
  - Optimized database performance with cursor-based deterministic pagination, B-Tree composite indexes on `(store_id, created_at)`, 500ms debounced search, and Upstash Redis caching with a 10-minute TTL for PostgreSQL JSONB analytics.
  - Implemented an automated single-query PostgreSQL CTE transaction for archiving orders older than 30 days into `orders_archive`.
  - Enforced code reliability with 42 automated Jest and Supertest test cases covering RBAC, auth, schema validation, concurrency, and API routes.
- **Key Features:**
  - Interactive multi-store POS interface (`/pos`, `/create-order`) and real-time orders board with store-specific live filtering.
  - 3-tier RBAC system (SuperAdmin, Store Admin, Customer) secured with JWT tokens and bcrypt password hashing.
  - Real-time audio and visual alerts (chimes and notification badges) for incoming orders and status updates.
  - Live analytics dashboard displaying daily order trends, per-store revenue, and Top 5 selling items computed via PostgreSQL `jsonb_to_recordset`.
  - Multi-stage Docker containerization and automated cloud deployment across Vercel, Render, Neon, and Upstash.
- **Challenges & Solutions:**
  - *Challenge:* Order status update race conditions under simultaneous POS operator and kitchen actions.
  - *Solution:* Utilized PostgreSQL `SELECT ... FOR UPDATE` row-level locking wrapped in atomic Prisma transactions to guarantee serializable consistency.
  - *Challenge:* Computationally expensive JSONB aggregations slowing down multi-store admin dashboards.
  - *Solution:* Implemented Upstash Redis caching with 10-minute TTL and automated event-driven cache invalidation on order state transitions.
- **GitHub URL:** https://github.com/Uday1232/OrderPulse
- **Live Demo URL:** https://orderpulse-frontend-three.vercel.app *(Backend API: https://orderpulse-b6de.onrender.com)*

---

## 4. RestaurantOS  -  Restaurant Management and Billing System
- **Category:** JavaScript / TypeScript Full Stack
- **Short Description:** A full-stack restaurant management and billing platform streamlining table management, QR-based digital menus, KOT kitchen workflows, recipe-based inventory deduction, and billing.
- **Tech Stack:** React.js, Node.js, Express.js, PostgreSQL, JWT Authentication, bcrypt, REST APIs, QR Code, Docker.
- **Problem Statement:** Small-to-medium restaurants often rely on fragmented paper tickets for kitchen orders and manual inventory tallies, causing communication errors, inaccurate stock levels, and slow table turnover.
- **Solution & Architecture:**
  - Full-stack client-server architecture with a React.js single-page application and a modular Express.js REST API backend connected to PostgreSQL.
  - Structured modular design separating routing, controllers, business services, and database persistence layers.
  - Built token-based authentication using JSON Web Tokens (JWT), bcrypt password hashing, and role-based route protection.
  - Designed a recipe-based relational inventory model linking menu items with raw ingredients to automatically decrement stock quantities when orders are processed.
- **Key Features:**
  - QR-based table ordering with unique table tokens and direct digital menu access.
  - Real-time table management and occupancy status tracking.
  - Kitchen Order Ticket (KOT) workflow coordinating order preparation between floor waitstaff and the kitchen.
  - Automated ingredient-level inventory deduction using recipe-based stock management.
  - Comprehensive billing module with automated tax/discount calculations and payment tracking.
  - SQL-driven admin analytics tracking revenue, order totals, top-selling items, and low-inventory threshold alerts.
- **Challenges & Solutions:**
  - *Challenge:* Maintaining accurate raw ingredient inventory counts across diverse menu preparations.
  - *Solution:* Created relational mapping between menu items and raw ingredient requirements, executing automatic stock deduction upon order completion.
  - *Challenge:* Securing customer table ordering without requiring user registration.
  - *Solution:* Generated unique, time-bound cryptographic table tokens embedded into table QR codes to authenticate guest orders to specific tables.
- **GitHub URL:** https://github.com/Uday1232/RestaurantOS
- **Live Demo URL:** TBD

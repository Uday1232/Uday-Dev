import { PersonalInfo } from '@/types';

export const personalData: PersonalInfo = {
  name: 'Uday Badhe',
  title: 'Full Stack Developer',
  tagline: 'Building scalable applications. Learning continuously. Creating meaningful solutions.',
  location: 'Pune, Maharashtra, India',
  phone: '+91 9579053200',
  email: 'udaybadhe2004@gmail.com',
  avatarUrl: '/images/uday-profile.png',
  about: [
    'Full Stack Developer based in Pune, Maharashtra, specializing in both Java Full Stack (Java 21, Spring Boot, Spring Security, Hibernate/JPA) and JavaScript/TypeScript Full Stack (Next.js 14, React 18, Node.js, Express.js).',
    'Experienced in architecting and delivering production-ready applications with robust RESTful APIs, role-based access control (RBAC/JWT), database transaction integrity, and real-time WebSockets.',
    'Graduated with a Bachelor of Engineering in Computer Engineering (7.91 CGPA) from Pravara Rural Engineering College. Passionate about clean architecture, scalable distributed backend systems, and containerized deployments using Docker and PostgreSQL.',
  ],
  resumePdfPath: '/resume/Uday_Badhe_Resume.pdf',
  initials: 'UB',
  availability: {
    status: 'Open to opportunities',
    text: 'Actively seeking Full Stack / Backend Engineering roles',
  },
  ecosystems: [
    {
      id: 'java-fullstack',
      title: 'Java Full Stack Ecosystem',
      subtitle: 'Enterprise-grade backends, microservices, and robust REST APIs',
      description:
        'Architecting secure, scalable backend services with Java 21, Spring Boot, Spring Security, Spring Data JPA, and PostgreSQL with database migrations.',
      technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Flyway', 'PostgreSQL', 'Docker'],
      keyHighlights: [
        'Built enterprise hiring and recruitment systems (SmartHire) integrating Google Gemini AI and Spring AI.',
        'Production hotel automation platform with Razorpay payment processing and idempotent transactions.',
        'Hands-on internship experience developing scalable Java REST APIs at Technogrowth Software Solutions.',
      ],
    },
    {
      id: 'js-ts-fullstack',
      title: 'JavaScript / TypeScript Ecosystem',
      subtitle: 'Modern real-time web apps, high-performance APIs, and reactive interfaces',
      description:
        'Engineering end-to-end TypeScript applications with Next.js 14 App Router, React 18, Node.js, Express.js, Prisma ORM, and Redis caching.',
      technologies: ['TypeScript', 'Next.js 14', 'React 18', 'Node.js', 'Express.js', 'Prisma ORM', 'Socket.IO', 'Redis', 'PostgreSQL'],
      keyHighlights: [
        'Architected StorePulse: Multi-store POS platform with Socket.IO rooms, row-level locking, and 42 automated tests.',
        'Engineered RestaurantOS: Full-stack management platform featuring QR table ordering and recipe-based inventory deduction.',
        'Optimized data queries with cursor pagination, B-Tree composite indexes, and Redis TTL caching.',
      ],
    },
  ],
};

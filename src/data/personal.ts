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
    'Experienced in developing full-stack web applications with RESTful APIs, role-based access control (RBAC/JWT), database transaction integrity, and real-time WebSockets.',
    'Graduated with a Bachelor of Engineering in Computer Engineering (7.91 CGPA) from Pravara Rural Engineering College. Passionate about clean architecture, modular backend systems, and containerized deployments using Docker and PostgreSQL.',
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
      subtitle: 'Modular backends, RESTful APIs, and database-driven architectures',
      description:
        'Developing secure backend services with Java 21, Spring Boot, Spring Security, Spring Data JPA, and PostgreSQL with database migrations.',
      technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Flyway', 'PostgreSQL', 'Docker'],
      keyHighlights: [
        'Built SmartHire, an AI-assisted recruitment management platform integrating Google Gemini AI via Spring AI.',
        'Developed a full-stack hotel management platform with Razorpay payment integration and idempotent transaction handling.',
        'Hands-on internship experience developing scalable Java REST APIs at Technogrowth Software Solutions.',
      ],
    },
    {
      id: 'js-ts-fullstack',
      title: 'JavaScript / TypeScript Ecosystem',
      subtitle: 'Real-time web applications, REST APIs, and reactive interfaces',
      description:
        'Building full-stack TypeScript applications with Next.js 14 App Router, React 18, Node.js, Express.js, Prisma ORM, and Redis caching.',
      technologies: ['TypeScript', 'Next.js 14', 'React 18', 'Node.js', 'Express.js', 'Prisma ORM', 'Socket.IO', 'Redis', 'PostgreSQL'],
      keyHighlights: [
        'Built StorePulse: A deployed multi-outlet POS application featuring Socket.IO rooms, row-level concurrency control, and 42 automated tests.',
        'Engineered RestaurantOS: Full-stack management platform featuring QR table ordering and recipe-based inventory deduction.',
        'Optimized data queries with cursor pagination, B-Tree composite indexes, and Redis TTL caching.',
      ],
    },
    {
      id: 'ai-engineering',
      title: 'AI Engineering (Currently Learning)',
      subtitle: 'LLMs, RAG pipelines, vector search, and agentic workflows',
      description:
        'Active learning track focused on integrating Large Language Models into backend applications, designing RAG architectures with vector databases, and building autonomous agent workflows using LangChain and Spring AI.',
      technologies: ['LLMs', 'Prompt Engineering', 'RAG', 'Vector Databases', 'AI Agents', 'Spring AI', 'Python'],
      keyHighlights: [
        'Enrolled in Complete Generative AI Course with Langchain & Huggingface on Udemy.',
        'Hands-on Spring AI integration for automated resume analysis and question generation in SmartHire.',
        'Exploring autonomous multi-agent patterns, embeddings, and vector database retrieval.',
      ],
    },
  ],
};

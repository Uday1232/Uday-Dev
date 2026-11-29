import { CertificationItem } from '@/types';

/**
 * Strict Honesty Rule: Only earned and verified credentials are listed here.
 * Mapped directly to verified PDF certificates in /certificates/.
 */
export const certificationsData: CertificationItem[] = [
  {
    id: 'udemy-java-mastery',
    title: 'Learn JAVA Programming - Beginner to Master',
    issuingOrg: 'Udemy (Instructor: Abdul Bari, 61.5 hrs)',
    issueDate: 'Oct 16, 2026',
    category: 'Java',
    credentialId: 'UC-d4dfffca-2d52-4fcc-9d9f-83c251f56bc5',
    verificationUrl: 'https://ude.my/UC-d4dfffca-2d52-4fcc-9d9f-83c251f56bc5',
    certificateUrl: '/certificates/udemy-java-certificate.pdf',
    credentialType: 'Course Completion Certificate',
    skills: ['Core Java', 'OOP Concepts', 'Multithreading', 'Collections Framework', 'Exception Handling', 'Generics'],
  },
  {
    id: 'technogrowth-java-intern',
    title: 'Java Developer Internship Certificate',
    issuingOrg: 'Technogrowth Software Solutions Pvt. Ltd., Pune',
    issueDate: 'Jan 2025',
    category: 'Java',
    certificateUrl: '/certificates/technogrowth-java-intern.pdf',
    credentialType: 'Internship Certificate',
    skills: ['Core Java', 'Hibernate', 'REST APIs', 'Spring', 'SQL', 'Agile Collaboration'],
  },
  {
    id: 'lending-buddha-mobile-intern',
    title: 'Mobile App Development & Testing Internship',
    issuingOrg: 'Lending Buddha, Noida',
    issueDate: 'Dec 2024',
    category: 'Mobile Development',
    credentialId: 'Z6PZKFZI29LFVB8E',
    certificateUrl: '/certificates/lending-buddha-app-dev-intern.pdf',
    credentialType: 'Internship Certificate',
    skills: ['Mobile App Dev', 'App Testing', 'Debugging', 'UI/UX Design', 'QA Testing'],
  },
  {
    id: 'coding-raja-webdev-intern',
    title: 'Web Development Internship Certificate',
    issuingOrg: 'Coding Raja Technologies (AICTE / MSME)',
    issueDate: 'Apr 2024',
    category: 'Web Development',
    credentialId: 'MAR/PH1/1/24/05ZiV',
    certificateUrl: '/certificates/coding-raja-webdev-intern.pdf',
    credentialType: 'Internship Certificate',
    skills: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
  },
  {
    id: 'cognifyz-webdev-intern',
    title: 'Web Development Internship Certificate',
    issuingOrg: 'Cognifyz Technologies, Nagpur (AICTE / MSME)',
    issueDate: 'Mar 2024',
    category: 'Web Development',
    credentialId: 'CTI/A1/C17055',
    certificateUrl: '/certificates/cognifyz-webdev-intern.pdf',
    credentialType: 'Internship Certificate',
    skills: ['Web Development', 'Frontend Integration', 'JavaScript', 'UI Engineering'],
  },
];

export interface Ecosystem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  keyHighlights: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  about: string[];
  resumePdfPath: string;
  initials: string;
  availability: {
    status: 'Available' | 'Open to opportunities' | 'Unavailable';
    text: string;
  };
  ecosystems: Ecosystem[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'external';
  label: string;
  isPrimary: boolean;
}

export interface SkillItem {
  name: string;
  context?: string;
  highlighted?: boolean;
}

export interface SkillCategory {
  id: string;
  category: string;
  description?: string;
  badge?: string;
  status?: string;
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'AI-Based Projects'
  | 'Java Full Stack'
  | 'JavaScript / TypeScript'
  | 'Backend Development';

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  ecosystem: 'Java' | 'TypeScript' | 'Hybrid';
  shortDescription: string;
  problemStatement: string;
  solutionArchitecture: string;
  keyFeatures: string[];
  challengesAndSolutions: ChallengeSolution[];
  techStack: string[];
  imageUrl?: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  backendUrl?: string | null;
  featured: boolean;
  order: number;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  status: 'In Progress' | 'Completed';
  location?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string[];
  techStack: string[];
  certificateUrl?: string;
  credentialId?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuingOrg: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateUrl?: string;
  category: string;
  badgeUrl?: string;
  skills?: string[];
  isPlaceholder?: boolean;
  credentialType?: 'Course Completion Certificate' | 'Internship Certificate' | 'Professional Certification';
}

export interface LearningItem {
  id: string;
  topic: string;
  category: string;
  status: 'In Progress' | 'Planned' | 'Completed';
  startDate: string;
  completionDate?: string;
  description: string;
  relatedTech: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  technology: string;
  platform: 'Udemy' | 'YouTube' | string;
  type: 'Course' | 'YouTube' | 'Bootcamp' | 'Guide' | 'Documentation' | string;
  url: string;
  creator?: string;
  description: string;
  badge?: string;
  topics: string[];
  durationOrFormat?: string;
  level?: string;
}

export interface TechnicalNote {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyPoints: string[];
  relatedTech: string[];
}

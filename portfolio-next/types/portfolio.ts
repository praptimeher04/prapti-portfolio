export interface NavLink {
  label: string;
  fragment: string;
}

export interface Skill {
  name: string;
  category: string;
}

export interface EducationItem {
  title: string;
  status: 'Completed' | 'Pursuing';
  institution?: string;
  years?: string;
}

export interface ExperienceItem {
  title: string;
  company?: string;
  duration: string;
  status: 'Completed' | 'Pursuing';
  description?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  /** Path under /public, e.g. /images/projects/my-app.png */
  screenshot?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer?: string;
  date?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: 'linkedin' | 'github' | 'mail';
}

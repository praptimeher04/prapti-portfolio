/**
 * ---------------------------------------------------------------------------
 *  EDIT ME
 * ---------------------------------------------------------------------------
 *  This file is the single place to update Prapti's personal information.
 *  Every component reads from here, so changing a value updates the whole
 *  site. Add new projects/certifications/skills by adding new objects to the
 *  matching array — no other file needs to change.
 * ---------------------------------------------------------------------------
 */
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavLink,
  ProjectItem,
  Skill,
  SocialLink,
} from '@/types/portfolio';

export const PROFILE = {
  name: 'Prapti Manoj Meher',
  role: 'Computer Engineering Student | Developer',
  tagline:
    'I am a Computer Engineering student and developer interested in building web and mobile applications. I enjoy learning new technologies and developing practical, real-world applications.',
  email: 'praptimeher04@gmail.com',
  // Place the real file at public/resume/Prapti_Manoj_Meher_Resume.pdf
  resumePath: '/resume/Prapti_Manoj_Meher_Resume.pdf',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', fragment: 'home' },
  { label: 'About', fragment: 'about' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Education', fragment: 'education' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'Certifications', fragment: 'certifications' },
  { label: 'Resume', fragment: 'resume' },
  { label: 'Contact', fragment: 'contact' },
];

export const SKILLS: Skill[] = [
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Angular', category: 'Frontend' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'Java', category: 'Backend' },
  { name: 'Java Spring Boot', category: 'Backend' },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'Diploma',
    status: 'Completed',
    // Add institution name and years here once confirmed.
    institution: '',
    years: '',
  },
  {
    title: "Bachelor's Degree in Computer Engineering",
    status: 'Pursuing',
    institution: '',
    years: '',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Web Designing Internship',
    duration: '3 months',
    status: 'Completed',
    // Add company name here once confirmed.
    company: '',
  },
  {
    title: 'App Development Internship',
    company: 'Lekam Mobility Pvt. Ltd.',
    duration: '3 months',
    status: 'Completed',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Electrician Management Application',
    description:
      'A mobile and web application that allows users to easily book electrician and plumbing services, schedule service calls, and purchase electrical tools directly through a built-in catalog.',
    technologies: ['Angular', 'Flutter', 'Dart'],
    screenshot: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    title: 'Municipal Corporation Management App',
    description:
      'A civic management application designed for municipal corporations to streamline community waste reporting, track public maintenance requests, and manage municipal services.',
    technologies: ['Java', 'Spring Boot', 'HTML', 'CSS'],
    screenshot: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    title: 'StepOut Mobile Application',
    description:
      'A feature-rich mobile application designed for planning outdoor activities, exploring local destinations, and organizing group outings with seamless navigation.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    screenshot: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Web Designing Certification' },
  { title: 'App Development Certification' },
  { title: 'Full Stack Development Certification' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    // Replace with Prapti's LinkedIn profile URL.
    url: 'https://www.linkedin.com/in/REPLACE_ME',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    // Replace GITHUB_USERNAME once the exact username is known.
    url: 'https://github.com/REPLACE_ME',
    icon: 'github',
  },
  {
    label: 'Email',
    url: `mailto:${PROFILE.email}`,
    icon: 'mail',
  },
];

export interface SiteProfile {
  site_title: string;
  meta_description: string;
  full_name: string;
  headline: string;
  bio: string;
  availability: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  location: string;
  hero_roles: string[];
  education_items: string[];
  career_goals: string[];
  resume_note: string;
  avatar_url: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  description: string;
  icon: string;
  order: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  github_url: string;
  live_url: string;
  featured: boolean;
  order: number;
  image_url: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  currently_working: boolean;
  summary: string;
  highlights: string[];
  order: number;
}

export interface Achievement {
  id: number;
  label: string;
  value: number;
  suffix: string;
  order: number;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issued_on: string;
  credential_url: string;
  description: string;
  order: number;
  image_url: string;
}

export interface DemoStats {
  label: string;
  value: string;
}

export interface ResumeMeta {
  id: number;
  title: string;
  active: boolean;
  updated_at: string;
  view_url: string;
  download_url: string;
}

export interface HomePayload {
  profile: SiteProfile;
  skills: Skill[];
  services: Service[];
  projects: Project[];
  experiences: Experience[];
  achievements: Achievement[];
  certificates: Certificate[];
  resume: ResumeMeta | null;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "success" | "error" | "info";
}

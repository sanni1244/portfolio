export interface Project {
  id: string;
  title?: string;
  description?: string;
  url?: string;
  githubUrl?: string;
  demoUrl?: string;
  articleUrl?: string;
  designUrl?: string;
  image?: string;
  role?: string;
  tags?: string;
  date?: string;
  highlights?: string[];
  source?: "github" | "db";
  featured?: boolean;
  repo?: string;
  inDevelopment?: boolean;
  backendOnly?: boolean;
}

export interface Profile {
  greeting?: string;
  name?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  phone?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  resumeUrl?: string;
  portraitImage?: string;
  skills?: string;
  tools?: string;
  portfolioHeading?: string;
  portfolioTitle?: string;
  portfolioSubtitle?: string;
  hiddenRepos?: string[];
  devRepos?: string[];
  backendRepos?: string[];
}

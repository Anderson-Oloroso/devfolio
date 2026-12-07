export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface BilingualText {
  es: string;
  en: string;
}

export interface ProfileData {
  fullName: string;
  firstName: string;
  lastName: string;
  handle: string;
  studioBrand: string;
  studioUrl: string;
  role: BilingualText;
  headline: BilingualText;
  summary: BilingualText;
  about: BilingualText;
  philosophy: BilingualText;
  location: BilingualText;
  locationDetail: BilingualText;
  timezone: string;
  languages: {
    spanish: BilingualText;
    english: BilingualText;
    englishLevel: string;
  };
  contact: {
    email: string;
    studioEmail: string;
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
    cvUrl: string;
  };
  portraitUrl: string;
  githubBaseline: {
    totalPublicRepos: number;
    ownPublicRepos: number;
    forkPublicRepos: number;
    accountCreatedYear: number;
  };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: BilingualText;
  period: BilingualText;
  status: 'active' | 'completed';
  badge: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
  architectureLayers: BilingualText[];
  technologies: BilingualText[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: BilingualText;
  period: BilingualText;
  status: 'active' | 'completed';
  hoursBreakdown?: BilingualText;
  summary: BilingualText;
  focusAreas: BilingualText[];
}

export interface EndorsementItem {
  id: string;
  name: string;
  title: BilingualText;
  relationship: BilingualText;
}

export type StackDomainId = 'backend' | 'data' | 'ai_rag' | 'devops_security';

export interface StackDomain {
  id: StackDomainId;
  title: BilingualText;
  subtitle: BilingualText;
  pipelineFormula: BilingualText;
  description: BilingualText;
  accentColor: string;
}

export interface TechSkillItem {
  id: string;
  name: string;
  domain: StackDomainId;
  status?: 'consolidated' | 'exploring';
  roleNote: BilingualText;
  proofRepos: string[];
}

export type ProjectCategory =
  | 'all'
  | 'backend'
  | 'databases'
  | 'ai_rag'
  | 'security'
  | 'fullstack';

export interface SisterRepoLink {
  label: string;
  url: string;
}

export interface LiveEndpointLink {
  label: BilingualText;
  url: string;
  kind: 'app' | 'docs' | 'health';
}

export interface ProjectItem {
  id: string;
  repoName: string;
  title: BilingualText;
  tagline: BilingualText;
  categories: Exclude<ProjectCategory, 'all'>[];
  featured: boolean;
  year: string;
  pushedAt: string;
  statusLabel: BilingualText;
  isSpecPhase?: boolean;
  summary: BilingualText;
  architecture: BilingualText;
  highlights: BilingualText[];
  technologies: string[];
  repoUrl: string;
  demoUrl?: string;
  liveEndpoints?: LiveEndpointLink[];
  sisterRepos?: SisterRepoLink[];
  diagramUrl?: string;
  topologyNodes: [BilingualText, BilingualText, BilingualText, BilingualText];
}

export interface HobbyItem {
  id: string;
  title: BilingualText;
  pillar: BilingualText;
  story: BilingualText;
  imageUrl: string;
  spanClass: string;
}

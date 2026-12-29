export interface JobEntry {
  company: string;
  role: string;
  period: string;
  engagement?: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
}

export interface AchievementLabels {
  teamLeadership: string;
  clientCommunication: string;
  sprintPlanning: string;
  reengineering: string;
  i18n: string;
  animations: string;
  performance: string;
  testing: string;
  cicd: string;
  formValidation: string;
  codeQuality: string;
  dashboardArchitecture: string;
  rbacMiddleware: string;
  multiCurrency: string;
  mobileDetection: string;
  e2eLeadership: string;
  featureArchitecture: string;
  codeStandards: string;
  authRbac: string;
  cartCheckout: string;
  stockControl: string;
  crossFeature: string;
  complexForms: string;
  businessValidations: string;
  roleBasedFlows: string;
  componentReuse: string;
  asyncErrorHandling: string;
  mobileFromScratch: string;
  scalableMobileArch: string;
  videoStreaming: string;
  multiProfileOnboarding: string;
  localPersistence: string;
  observability: string;
  metaAudit: string;
  scrollStorytelling: string;
  heroImplementation: string;
  crossRepoConsistency: string;
  cmsIntegration: string;
  animationSystems: string;
}

export interface EducationEntry {
  title: string;
  institution: string;
  period: string;
}

export interface NavLabels {
  work: string;
  career: string;
  stack: string;
  about: string;
  localeEs: string;
  localeEn: string;
  language: string;
  skipToContent: string;
  primary: string;
  sections: string;
  newTab: string;
}

export interface HeroLabels {
  whoami: string;
  headline: string;
  subheadline: string;
  lsWork: string;
  archiveDirectory: string;
  ready: string;
  session: string;
  directoriesFound: string;
  commandLabel: string;
  commandNotFound: string;
  noSuchDirectory: string;
  listOnly: string;
  personal: Array<{ directory: string; items: string[] }>;
}

export interface SectionLabels {
  workPrompt: string;
  workBranch: string;
  workIntro: string;
  archivePrompt: string;
  archiveHint: string;
  careerPrompt: string;
  stackPrompt: string;
  aboutPrompt: string;
  aboutFile: string;
}

export interface StackGroupLabels {
  web: string;
  data: string;
  tooling: string;
  ai: string;
}

export interface AboutLabels {
  bio: string;
  role: string;
}

export interface ContactLabels {
  copy: string;
  copied: string;
  linkedin: string;
}

export interface Dictionary {
  nav: NavLabels;
  hero: HeroLabels;
  sections: SectionLabels;
  about: AboutLabels;
  experience: {
    jobs: JobEntry[];
    projects: Record<string, ProjectEntry>;
    achievements: AchievementLabels;
  };
  stack: {
    groups: StackGroupLabels;
  };
  education: {
    entries: EducationEntry[];
  };
  contact: ContactLabels;
  meta: {
    title: string;
    description: string;
  };
  notFound: {
    terminalTitle: string;
    boot: Array<{
      text: string;
      suffix: string;
      style: "muted" | "error" | "dim";
    }>;
    subtitle: string;
    hint: string;
    goHome: string;
    goBack: string;
    prompt: string;
  };
}

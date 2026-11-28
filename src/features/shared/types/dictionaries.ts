export interface JobEntry {
  company: string;
  role: string;
  period: string;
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
  monorepo: string;
  mobile: string;
  testing: string;
  cicd: string;
  formValidation: string;
  containerization: string;
  codeQuality: string;
  dashboardArchitecture: string;
  rbacMiddleware: string;
  multiCurrency: string;
  reportDownloads: string;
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
  multipartIntegration: string;
  multiEndpoint: string;
  roleBasedFlows: string;
  uxConsistency: string;
  componentReuse: string;
  asyncErrorHandling: string;
  mobileFromScratch: string;
  tiktokUx: string;
  curatedFeed: string;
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
  ready: string;
  session: string;
  directoriesFound: string;
}

export interface SectionLabels {
  workPrompt: string;
  workBranch: string;
  workIntro: string;
  archivePrompt: string;
  archiveTitle: string;
  archiveHint: string;
  careerPrompt: string;
  careerCommand: string;
  stackPrompt: string;
  stackCommand: string;
  aboutPrompt: string;
  aboutFile: string;
}

export interface StackGroupLabels {
  web: string;
  mobile: string;
  data: string;
  tooling: string;
}

export interface AboutLabels {
  bio: string;
  status: string;
  monogram: string;
  role: string;
}

export interface ContactLabels {
  copy: string;
  copied: string;
  email: string;
  phone: string;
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

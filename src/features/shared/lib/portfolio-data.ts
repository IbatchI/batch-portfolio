export const portfolioData = {
  name: "Lucas",
  lastName: "Hernandez",
  title: "Frontend Developer",
  handle: "lucas",
  timezone: "ART (UTC-3)",

  experience: [
    {
      company: "Mindata",
      period: "May 2026 - Presente",
      status: "active" as const,
      logo: "/experience/mindata-logo.svg",
      commitHash: "c0ffee1",
      projects: [
        {
          key: "RIU Hotels Website",
          slug: "riu-hotels",
          featured: true,
          windowFile: "riu-hotels.ts",
          windowMeta: "angular",
          url: "https://www.riu.com/es",
          achievements: [
            "i18n",
            "performance",
            "codeStandards",
            "featureArchitecture",
          ],
          tech: ["Angular", "TypeScript", "Jest"],
        },
      ],
    },
    {
      company: "Midas Consultores",
      period: "May 2021 - Abr 2026",
      status: "complete" as const,
      commitHash: "8f12a4c",
      projects: [
        {
          key: "YClick",
          slug: "yclick",
          featured: true,
          windowFile: "yclick-invest.tsx",
          windowMeta: "typescript",
          url: "https://yclick-home.ypf.com/#/",
          achievements: [
            "teamLeadership",
            "clientCommunication",
            "sprintPlanning",
            "reengineering",
          ],
          tech: [
            "React",
            "TypeScript",
            "Micro-frontends",
            "Screaming Architecture",
            "Scrum",
          ],
        },
        {
          key: "CGI Capital Landing",
          slug: "cgi-capital-landing",
          featured: false,
          windowFile: "cgi-landing.tsx",
          windowMeta: "next.js",
          url: "https://www.cgi-capital.com/en",
          achievements: [
            "teamLeadership",
            "i18n",
            "animations",
            "performance",
            "formValidation",
            "codeQuality",
          ],
          tech: [
            "Next.js",
            "TypeScript",
            "Framer Motion",
            "i18next",
            "Zod",
            "React Hook Form",
            "shadcn/ui",
            "SonarQube",
          ],
        },
        {
          key: "CGI Capital Platform",
          slug: "cgi-capital-platform",
          featured: false,
          windowFile: "cgi-platform.tsx",
          windowMeta: "next.js",
          url: "https://plataforma.cgi-capital.com",
          achievements: [
            "dashboardArchitecture",
            "rbacMiddleware",
            "multiCurrency",
            "teamLeadership",
            "mobileDetection",
          ],
          tech: [
            "Next.js 14",
            "TypeScript",
            "TanStack Query",
            "TanStack Table",
            "NextAuth",
            "shadcn/ui",
            "Recharts",
            "Zod",
            "Vitest",
          ],
        },
        {
          key: "Midas Filters Commerce",
          slug: "midas-filters",
          featured: false,
          windowFile: "midas-filters.tsx",
          windowMeta: "react",
          achievements: [
            "teamLeadership",
            "e2eLeadership",
            "reengineering",
            "featureArchitecture",
            "codeStandards",
            "authRbac",
            "cartCheckout",
            "stockControl",
            "codeQuality",
            "sprintPlanning",
            "clientCommunication",
          ],
          tech: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "TanStack Query",
            "TanStack Table",
            "Zustand",
            "Axios",
            "React Hook Form",
            "Zod",
            "Vitest",
            "Testing Library",
            "Husky",
            "Screaming Architecture",
            "Scrum",
          ],
        },
        {
          key: "EDEMSA Contratistas",
          slug: "edemsa",
          featured: false,
          windowFile: "edemsa.tsx",
          windowMeta: "react",
          achievements: [
            "crossFeature",
            "complexForms",
            "roleBasedFlows",
            "componentReuse",
            "asyncErrorHandling",
            "teamLeadership",
          ],
          tech: [
            "React",
            "Material UI",
            "Axios",
            "Formik",
            "Yup",
            "React Table",
            "date-fns",
            "Sass",
            "Styled Components",
            "Zustand",
            "Husky",
          ],
        },
      ],
    },
    {
      company: "Caramel Point",
      period: "Dic 2024 - Apr 2025",
      status: "complete" as const,
      logo: "/experience/caramel-point.png",
      commitHash: "5d83b10",
      projects: [
        {
          key: "UP App",
          slug: "up-app",
          featured: true,
          windowFile: "up-app-pipeline.tsx",
          windowMeta: "react-native",
          achievements: [
            "mobileFromScratch",
            "scalableMobileArch",
            "videoStreaming",
            "multiProfileOnboarding",
            "i18n",
            "localPersistence",
            "observability",
            "metaAudit",
          ],
          tech: [
            "Expo",
            "React Native",
            "TypeScript",
            "Expo Router",
            "TanStack Query",
            "Zustand",
            "React Hook Form",
            "i18next",
            "react-native-mmkv",
            "react-native-reanimated",
            "react-native-gesture-handler",
            "react-native-video",
            "Mux",
            "Sentry",
            "Jest",
            "React Native Testing Library",
          ],
        },
        {
          key: "Core DAO Ecosystem",
          slug: "core-dao",
          featured: true,
          windowFile: "core-dao-webgl.ts",
          windowMeta: "next.js",
          url: "https://coredao.org/",
          achievements: [
            "scrollStorytelling",
            "animationSystems",
            "heroImplementation",
            "cmsIntegration",
            "crossRepoConsistency",
            "i18n",
            "performance",
          ],
          tech: [
            "Next.js 14",
            "React 18",
            "TypeScript",
            "GSAP",
            "Lenis",
            "Spline",
            "SCSS",
            "Framer Motion",
            "Vue 3",
            "Strapi",
            "TanStack Query",
            "Wagmi",
          ],
        },
      ],
    },
    {
      company: "Agripay",
      period: "Sep 2021 - May 2022",
      status: "complete" as const,
      commitHash: "1a9e772",
      projects: [
        {
          key: "Agripay Back Office",
          slug: "agripay",
          featured: false,
          windowFile: "agripay.ts",
          windowMeta: "angular",
          url: "https://agripay.ar/",
          achievements: [
            "e2eLeadership",
            "codeStandards",
            "featureArchitecture",
            "businessValidations",
            "testing",
            "cicd",
          ],
          tech: ["Angular", "TypeScript", "Cypress", "Jest", "GitHub Actions"],
        },
      ],
    },
  ],

  skillsCatalog: [
    { id: "react", name: "React", icon: "/skills/react.svg" },
    { id: "nextjs", name: "Next.js", icon: "/skills/nextjs.svg", invert: true },
    { id: "typescript", name: "TypeScript", icon: "/skills/typescript.svg" },
    { id: "javascript", name: "JavaScript", icon: "/skills/javascript.svg" },
    { id: "tailwind", name: "Tailwind CSS", icon: "/skills/tailwind.svg" },
    { id: "git", name: "Git", icon: "/skills/git.svg" },
    { id: "github", name: "GitHub", icon: "/skills/github.svg" },
    { id: "gitlab", name: "GitLab", icon: "/skills/gitlab.svg" },
    { id: "reactNative", name: "React Native", icon: "/skills/reactnative.svg" },
    { id: "storybook", name: "Storybook", icon: "/skills/storybook.svg" },
    {
      id: "testingLibrary",
      name: "React Testing Library",
      icon: "/skills/testing-library.svg",
    },
    { id: "vitest", name: "Vitest", icon: "/skills/vitest.svg" },
    { id: "reactQuery", name: "React Query", icon: "/skills/react-query.svg" },
    { id: "zustand", name: "Zustand", icon: "/skills/zustand.png" },
    { id: "zod", name: "Zod", icon: "/skills/zod.svg" },
    {
      id: "reactHookForm",
      name: "React Hook Form",
      icon: "/skills/react-hook-form.svg",
    },
  ] as const,

  stackGroups: {
    web: ["react", "nextjs", "typescript", "javascript", "tailwind"] as const,
    mobile: ["reactNative"] as const,
    data: ["reactQuery", "zustand", "zod", "reactHookForm"] as const,
    tooling: [
      "vitest",
      "testingLibrary",
      "git",
      "github",
      "gitlab",
      "storybook",
    ] as const,
  },

  contact: {
    email: "lucashernandez904@gmail.com",
    phone: "+54 9 2302 354906",
    linkedin: "linkedin.com/in/lucasmateohernandez",
    linkedinUrl: "https://www.linkedin.com/in/lucasmateohernandez",
  },
} as const;

export type ExperienceStatus = "active" | "complete";

export type ProjectKey =
  (typeof portfolioData.experience)[number]["projects"][number]["key"];

export type FlattenedProject = {
  key: string;
  slug: string;
  featured: boolean;
  windowFile: string;
  windowMeta: string;
  url?: string;
  achievements: readonly string[];
  tech: readonly string[];
  company: string;
  period: string;
  logo?: string;
};

export function getAllProjects(): FlattenedProject[] {
  return portfolioData.experience.flatMap((job) =>
    job.projects.map((project) => ({
      ...project,
      url: "url" in project ? project.url : undefined,
      company: job.company,
      period: job.period,
      logo: "logo" in job ? job.logo : undefined,
    }))
  );
}

export function getFeaturedProjects(): FlattenedProject[] {
  const featuredOrder = ["riu-hotels", "up-app", "core-dao", "yclick"];
  const featured = getAllProjects().filter((project) => project.featured);
  return featuredOrder
    .map((slug) => featured.find((project) => project.slug === slug))
    .filter((project): project is FlattenedProject => Boolean(project));
}

export function getArchiveProjects(): FlattenedProject[] {
  return getAllProjects().filter((project) => !project.featured);
}

export function getSkillNames(ids: readonly string[]): string[] {
  return ids.map((id) => {
    const skill = portfolioData.skillsCatalog.find((entry) => entry.id === id);
    return skill?.name ?? id;
  });
}

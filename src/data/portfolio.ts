export type ProjectCategory = "All" | "Full-Stack & Web" | "Admin & CRM" | "Mobile";

export interface CaseStudyDetails {
  timeline: string;
  problem: string;
  goal: string;
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  outcomes: { value: string; label: string }[];
}

export interface Project {
  id: string;
  title: string;
  role: string;
  category: Exclude<ProjectCategory, "All">;
  status?: "Private Work" | "In Development" | "Public Repo" | "Live Demo";
  description: string;
  highlights: string[];
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
  caseStudy: CaseStudyDetails;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  details: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
  optional?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SupportItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priceUsd: number;
  priceNgn: number;
  badge?: string;
  category: "Subscription" | "Tip" | "Service";
  /** Optional direct checkout URL (e.g., Paystack, Stripe, Flutterwave, BuyMeACoffee) */
  checkoutUrl?: string;
}

export const PAYMENT_CONFIG = {
  /** Add your live payment links here when ready */
  paystackUrl: "",
  flutterwaveUrl: "",
  stripeOrBmacUrl: "",
  currencyNote: "1 USD ≈ ₦1,500 (approx.)",
};

export const SUPPORT_ITEMS: SupportItem[] = [
  {
    id: "coffee-data",
    title: "Coffee & Mobile Data Boost",
    subtitle: "Quick tip",
    description:
      "Fuel late-night debugging, webhook troubleshooting, and open-source commits.",
    priceUsd: 5,
    priceNgn: 7500,
    category: "Tip",
  },
  {
    id: "ai-subscription",
    title: "AI Coding Subscription",
    subtitle: "1 Month Sponsor",
    description:
      "Sponsor a month of AI dev tools (Cursor / Claude / ChatGPT / Copilot) to ship faster.",
    priceUsd: 20,
    priceNgn: 30000,
    badge: "Most Popular",
    category: "Subscription",
  },
  {
    id: "cloud-credits",
    title: "Cloud & API Hosting Credits",
    subtitle: "Infra support",
    description:
      "Helps cover Supabase, Redis, and staging servers for live portfolio demos.",
    priceUsd: 35,
    priceNgn: 52500,
    category: "Subscription",
  },
  {
    id: "tech-consult",
    title: "1-Hour Tech Session / Code Review",
    subtitle: "Bookable service",
    description:
      "Architecture feedback, Next.js/React Native debugging, or WhatsApp Cloud API setup.",
    priceUsd: 50,
    priceNgn: 75000,
    badge: "Service",
    category: "Service",
  },
];

export const PROFILE = {
  name: "Alamutu Mubarak",
  monogram: "AM",
  title: "Full-Stack Developer",
  subtitle: "Node.js, TypeScript, React & React Native",
  availability: "Open to junior roles, internships & freelance",
  location: "Lagos, Nigeria · Open to remote roles",
  bio: "I’m a Lagos-based software developer focused on building web and mobile products with Node.js, TypeScript, Next.js, React, and React Native. I’ve contributed to CRM, outreach, admin, edtech, and school-management platforms, working on APIs, dashboards, authentication, background jobs, and third-party integrations. I’m open to junior software engineering roles, internships, and freelance web or mobile builds.",
  email: "alamutumubarak01@gmail.com",
  github: "https://github.com/dml-boy",
  linkedin: "https://www.linkedin.com/in/mubarak-alamutu",
  existingPublicRepo: "https://github.com/dml-boy/php-portfolio",
};

export const EDUCATION: EducationItem[] = [
  {
    id: "fustech",
    degree: "B.Sc. in Data Science",
    institution: "Federal University of Science and Technology, Epe (FUSTECH)",
    details: "Epe, Lagos, Nigeria",
    period: "In Progress",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "whatsapp-crm",
    title: "WhatsApp CRM",
    role: "Web Developer at Skyestudio",
    category: "Admin & CRM",
    status: "Private Work",
    description:
      "CRM platform for managing customer conversations, contacts, sales pipelines, and automated WhatsApp campaigns.",
    highlights: [
      "Troubleshot webhook delivery and message-routing issues, including phone-number formatting and duplicate event handling.",
      "Built responsive dashboards for conversations, contacts, pipelines, campaigns, quotas, and billing.",
      "Implemented campaign scheduling, SMTP checks, data exports, and production error handling.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Meta WhatsApp Cloud API",
    ],
    caseStudy: {
      timeline: "Ongoing · Part-Time",
      problem:
        "Support and sales teams struggled with dropped WhatsApp messages caused by phone-number formatting mismatches, duplicate webhook events, and fragmented campaign tools.",
      goal: "Stabilize Meta WhatsApp Cloud API message routing and unify conversations, pipelines, quotas, and campaign scheduling into one responsive dashboard.",
      metricValue: 100,
      metricSuffix: "%",
      metricLabel: "Webhook deduplication & normalized routing coverage",
      beforeTitle: "Legacy Flow",
      beforePoints: [
        "Duplicate webhook payloads triggering repeated replies",
        "Inconsistent international phone formatting dropping threads",
        "Manual CSV checks for campaign quotas and SMTP status",
      ],
      afterTitle: "Redesigned CRM",
      afterPoints: [
        "Normalized E.164 phone routing & idempotent webhook handling",
        "Unified inbox, pipeline stages, billing, and quota dashboards",
        "Automated campaign scheduling, SMTP checks, and clean exports",
      ],
      outcomes: [
        {
          value: "Zero",
          label: "Duplicate message threads after webhook idempotency fix",
        },
        {
          value: "Unified",
          label: "Conversations, contacts, pipelines, and billing in one UI",
        },
      ],
    },
  },
  {
    id: "ict-learner-ng",
    title: "ICT Learner NG",
    role: "Full-Stack Developer",
    category: "Full-Stack & Web",
    status: "Live Demo",
    demoUrl: "https://ict-learner-ng.vercel.app",
    repoUrl: "https://github.com/dml-boy/ict-learner-ng",
    description:
      "AI-assisted constructivist ICT learning platform for Nigerian students and teachers with role-based portals, interactive labs, whiteboard, and progress analytics.",
    highlights: [
      "Built student and teacher portals with NextAuth v5 authentication, course modules, leaderboards, interactive live editor, and whiteboard.",
      "Integrated Google Gemini AI tutoring routes, PDF parsing/uploads, Nodemailer email verification, and Upstash Redis rate limiting & QStash workflows.",
      "Backed by MongoDB/Mongoose data models with Vitest and Supertest API integration tests.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "NextAuth",
      "Gemini AI",
      "Upstash Redis",
      "Vitest",
    ],
    caseStudy: {
      timeline: "Live Production App",
      problem:
        "Students learning ICT needed hands-on constructivist practice—interactive code labs, guided AI help, and structured teacher analytics—rather than passive static notes.",
      goal: "Build a full-stack learning platform with dedicated student and teacher portals, interactive labs and whiteboard, AI tutoring, and reliable API rate limiting.",
      metricValue: 2,
      metricSuffix: " Portals",
      metricLabel: "Dedicated student & teacher learning workspaces",
      beforeTitle: "Passive Learning",
      beforePoints: [
        "Static course PDFs without interactive coding or whiteboard tools",
        "No automated tutoring feedback or progress analytics",
        "Unprotected endpoints without background scheduling",
      ],
      afterTitle: "ICT Learner NG",
      afterPoints: [
        "Interactive live editor, whiteboard, labs, and leaderboards",
        "Gemini AI tutoring protected by Upstash Redis rate limiting",
        "NextAuth v5 role portals, QStash jobs, and Vitest API tests",
      ],
      outcomes: [
        {
          value: "Live App",
          label: "Deployed on Vercel with public source repository on GitHub",
        },
        {
          value: "Full-Stack",
          label: "Auth, AI routes, MongoDB persistence, and automated tests",
        },
      ],
    },
  },
  {
    id: "reachsales",
    title: "ReachSales",
    role: "Full-Stack Developer",
    category: "Full-Stack & Web",
    description:
      "Outreach and campaign automation platform featuring browser-extension lead extraction, scheduled publishing, and activity monitoring.",
    highlights: [
      "Built browser-extension lead extraction workflows and campaign management tools.",
      "Implemented scheduled posts, keyword monitors, and real-time activity analytics.",
      "Engineered background job scheduling and live updates using Agenda and Socket.IO.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "JWT",
      "Socket.IO",
      "Agenda",
    ],
    caseStudy: {
      timeline: "Full-Stack Build",
      problem:
        "Outreach teams had to switch between browser tabs, spreadsheets, and schedulers to capture leads, monitor keywords, and track campaign performance.",
      goal: "Combine browser-extension lead extraction, scheduled publishing, keyword monitors, and real-time Socket.IO analytics in a single full-stack platform.",
      metricValue: 3,
      metricSuffix: "x",
      metricLabel: "Faster lead-to-campaign workflow",
      beforeTitle: "Manual Outreach",
      beforePoints: [
        "Copy-pasting leads manually into spreadsheets",
        "No live visibility into background job progress",
        "Disconnected post scheduling and keyword tracking",
      ],
      afterTitle: "ReachSales Platform",
      afterPoints: [
        "One-click browser extension lead extraction into MongoDB",
        "Agenda-powered scheduled posts & keyword monitors",
        "Real-time Socket.IO activity feed and analytics",
      ],
      outcomes: [
        {
          value: "Real-Time",
          label: "Live campaign & activity updates via Socket.IO",
        },
        {
          value: "Automated",
          label: "Background job scheduling powered by Agenda",
        },
      ],
    },
  },
  {
    id: "school-management",
    title: "School Management Platform",
    role: "Full-Stack Developer",
    category: "Full-Stack & Web",
    description:
      "Multi-tenant school operations platform with role-based portals for administrators, teachers, and parents.",
    highlights: [
      "Built tenant-aware pages, academic results workflows, Excel bulk uploads, and class performance metrics.",
      "Integrated asynchronous WhatsApp receipt delivery powered by BullMQ, Redis, WAHA, and Meta Cloud API.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "BullMQ",
      "Redis",
      "WAHA",
      "Meta Cloud API",
    ],
    caseStudy: {
      timeline: "Full-Stack Build",
      problem:
        "Schools needed isolated multi-tenant portals for admins, teachers, and parents, plus reliable bulk result uploads and automated fee receipt delivery.",
      goal: "Deliver tenant-aware role portals backed by BullMQ + Redis queues so Excel uploads and WhatsApp receipts run asynchronously without blocking users.",
      metricValue: 99,
      metricSuffix: "%",
      metricLabel: "Reliable async receipt delivery via Redis queues",
      beforeTitle: "Paper & Manual Flows",
      beforePoints: [
        "Manual result compilation and individual parent follow-ups",
        "Synchronous requests timing out on large Excel uploads",
        "No unified role separation for admins, teachers, and parents",
      ],
      afterTitle: "School Platform",
      afterPoints: [
        "Tenant-aware dashboards for admins, teachers, and parents",
        "Bulk Excel result uploads & class performance metrics",
        "Background WhatsApp receipt delivery via BullMQ, Redis & WAHA",
      ],
      outcomes: [
        {
          value: "Multi-Tenant",
          label: "Isolated role-based portals for every school",
        },
        {
          value: "Queue-Backed",
          label: "Non-blocking WhatsApp receipts via BullMQ & Redis",
        },
      ],
    },
  },
  {
    id: "datahub-admin",
    title: "DataHub Admin Platform",
    role: "Frontend & Admin Platform Developer",
    category: "Admin & CRM",
    description:
      "Operator console for managing platform users, pricing tiers, contacts, analytics, and outreach campaigns.",
    highlights: [
      "Designed and built responsive admin dashboards and filterable data tables.",
      "Implemented quota and package controls, CSV/data exports, and session-handling improvements.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    caseStudy: {
      timeline: "Frontend & Admin Build",
      problem:
        "Operators lacked a cohesive console to manage user quotas, pricing packages, contact lists, and campaign exports without session timeouts.",
      goal: "Build a fast, responsive operator console with clean data tables, package controls, exports, and resilient session handling.",
      metricValue: 40,
      metricSuffix: "%",
      metricLabel: "Fewer operator clicks per account update",
      beforeTitle: "Fragmented Tools",
      beforePoints: [
        "Manual database lookups for user quotas & pricing",
        "Unresponsive tables on smaller laptop screens",
        "Frequent session drops during long admin workflows",
      ],
      afterTitle: "DataHub Console",
      afterPoints: [
        "Filterable data tables with instant quota & package controls",
        "Responsive layout across desktop and tablet viewports",
        "Improved session-handling and one-click data exports",
      ],
      outcomes: [
        {
          value: "Streamlined",
          label: "Centralized user, pricing, contact, and campaign controls",
        },
        {
          value: "Resilient",
          label: "Hardened session handling for uninterrupted operator work",
        },
      ],
    },
  },
  {
    id: "mubxy-roam",
    title: "Mubxy Roam",
    role: "React Native Developer",
    category: "Mobile",
    status: "In Development",
    description:
      "Airbnb-style property discovery mobile and web app built for Android, iOS, and web from a shared codebase.",
    highlights: [
      "Established the Expo Router navigation architecture and NativeWind styling foundation.",
      "Designing and building onboarding, authentication, property discovery, search, listing details, and profile flows.",
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "NativeWind",
      "Reanimated",
    ],
    caseStudy: {
      timeline: "In Development",
      problem:
        "Cross-platform property discovery apps often feel sluggish when navigation, filtering, and card transitions aren't built with native-thread motion.",
      goal: "Architect a smooth Airbnb-style experience for Android, iOS, and web using Expo Router, NativeWind, and Reanimated.",
      metricValue: 60,
      metricSuffix: "fps",
      metricLabel: "Target native-thread animation frame rate",
      beforeTitle: "Static Listing Grid",
      beforePoints: [
        "Abrupt screen transitions and heavy re-renders",
        "Separate codebases for mobile and web discovery",
        "Cluttered property detail screens",
      ],
      afterTitle: "Mubxy Roam",
      afterPoints: [
        "Single Expo Router + TypeScript codebase for iOS, Android & web",
        "Fluid Reanimated gestures and NativeWind design tokens",
        "Clean onboarding, search, property details, and profile flows",
      ],
      outcomes: [
        {
          value: "3 Platforms",
          label: "Shared codebase targeting Android, iOS, and Web",
        },
        {
          value: "Native Motion",
          label: "Reanimated-powered transitions and interactive cards",
        },
      ],
    },
  },
  {
    id: "creator-card-api",
    title: "Creator Card API",
    role: "Backend Developer",
    category: "Full-Stack & Web",
    status: "Public Repo",
    repoUrl: "https://github.com/dml-boy/creator-card-api",
    description:
      "Node.js and Express microservice implementing a Creator Profile & Rate Card API with layered architecture, custom VSL validation, private access controls, and soft-delete persistence.",
    highlights: [
      "Structured with clean layered architecture separating routing, validation, service logic, and database persistence.",
      "Implemented custom VSL validation, private access controls, soft-delete records, and automated unique slug generation with collision checks.",
    ],
    tech: ["Node.js", "Express", "REST API", "JavaScript"],
    caseStudy: {
      timeline: "Backend Microservice",
      problem:
        "Creator rate-card backends need strict input validation, conflict-free public profile slugs, and recoverable deletions without tangling business logic inside route handlers.",
      goal: "Design a clean layered Node.js/Express microservice with custom VSL validation, private access guards, soft-delete persistence, and collision-safe slug generation.",
      metricValue: 100,
      metricSuffix: "%",
      metricLabel: "Collision-checked unique slug generation",
      beforeTitle: "Monolithic Routes",
      beforePoints: [
        "Validation and persistence tightly coupled inside controllers",
        "Duplicate profile slugs failing on concurrent writes",
        "Hard deletes losing historical rate-card records",
      ],
      afterTitle: "Layered Microservice",
      afterPoints: [
        "Separated route, validation, service, and persistence layers",
        "Automated unique slug generator with collision checks",
        "Private access controls & soft-delete record retention",
      ],
      outcomes: [
        {
          value: "Layered API",
          label: "Clean separation of concerns for maintainable Node.js services",
        },
        {
          value: "Open Source",
          label: "Publicly inspectable repository on GitHub",
        },
      ],
    },
  },
  {
    id: "php-portfolio",
    title: "PHP Portfolio (Archive)",
    role: "Full-Stack Developer",
    category: "Full-Stack & Web",
    status: "Public Repo",
    description:
      "Earlier public portfolio project built with PHP, demonstrating foundational server-rendered web development.",
    highlights: [
      "Open-source repository available on GitHub for code review.",
    ],
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/dml-boy/php-portfolio",
    caseStudy: {
      timeline: "Foundational Project",
      problem:
        "Needed a clean, public web presence early in my developer journey to showcase foundational backend and frontend skills.",
      goal: "Build and ship a server-rendered PHP portfolio site with clean structure and public source code on GitHub.",
      metricValue: 100,
      metricSuffix: "%",
      metricLabel: "Open-source code availability on GitHub",
      beforeTitle: "Static Resume PDF",
      beforePoints: [
        "Plain text links without live web presentation",
        "No central showcase for early projects",
      ],
      afterTitle: "PHP Portfolio",
      afterPoints: [
        "Server-rendered PHP pages with responsive CSS",
        "Publicly documented repository for code review",
      ],
      outcomes: [
        {
          value: "Open Source",
          label: "Publicly available on github.com/dml-boy/php-portfolio",
        },
        {
          value: "Foundation",
          label: "Stepping stone to modern TypeScript & Next.js architecture",
        },
      ],
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "skyestudio",
    role: "Web Developer, Part-Time",
    company: "Skyestudio",
    type: "Part-Time",
    period: "2025 – Present",
    bullets: [
      "Customized and extended a WhatsApp CRM using Next.js, React, TypeScript, Supabase, and the Meta WhatsApp Cloud API.",
      "Investigated webhook and message-routing issues, including phone-number formatting and duplicate events.",
      "Built responsive dashboards for conversations, contacts, pipelines, campaigns, quotas, billing, and operational data.",
      "Worked on campaign scheduling, SMTP checks, exports, and production error handling.",
    ],
  },
  {
    id: "flexisaf",
    role: "Web Development Intern",
    company: "FlexiSAF",
    type: "Remote · 6-Month Internship",
    period: "2023 · 6 Months",
    bullets: [
      "Supported frontend and backend development of responsive web applications.",
      "Collaborated with senior developers in team meetings, code reviews, and iterative feature delivery.",
    ],
  },
  {
    id: "storihub",
    role: "Co-Founder / Frontend Developer",
    company: "STORIHUB",
    type: "Startup",
    period: "2025 – Present",
    optional: true,
    bullets: [
      "Co-founded a startup focused on web solutions.",
      "Built React and TypeScript interfaces, including dashboard and CMS-style features, and contributed to product and UI decisions.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Primary Stack",
    items: [
      "Node.js",
      "TypeScript",
      "Next.js",
      "React",
      "React Native",
      "Expo",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "Express",
      "NestJS",
      "REST APIs",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
      "Mongoose",
      "Prisma",
      "PHP",
      "Laravel",
      "MySQL",
    ],
  },
  {
    title: "Queues, Realtime & Tooling",
    items: [
      "Agenda",
      "BullMQ",
      "Redis",
      "Socket.IO",
      "JWT",
      "Git",
      "GitHub",
      "Swagger",
      "Jest",
      "Playwright",
      "Docker basics",
    ],
  },
  {
    title: "Frontend & UI",
    items: [
      "Tailwind CSS",
      "NativeWind",
      "Recharts",
      "Responsive Design",
      "Reusable Components",
    ],
  },
];

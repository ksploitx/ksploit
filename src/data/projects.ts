import { Project } from "@/types";

export const FEATURED_PROJECT_ID = "skilld";

export const projects: Project[] = [
  {
    id: "skilld",
    slug: "skilld",
    codename: "SKILLD",
    title: "Skilld",
    description:
      "Browser extension and Mac menubar app that reads what you type into Claude or ChatGPT and suggests or injects the right skill file (from skills.sh or GitHub) before you hit enter. Includes an auto-suggest toggle and rewrites messages so the AI understands them more clearly.",
    longDescription:
      "Browser extension and Mac menubar app that suggests and injects the right AI skill from skills.sh, GitHub, or your own library into Claude and ChatGPT before you hit send, plus a local skill manager for Claude Code and a built-in prompt clarifier. Built with a SwiftUI macOS menubar app, FastAPI backend, Manifest V3 TypeScript extension, PostgreSQL, Redis, and Docker Compose.",
    tech: [
      "Swift",
      "SwiftUI",
      "Python",
      "FastAPI",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    githubUrl: "https://github.com/ksploitx/skilld",
    coverImage: "/images/projects/cover-skilld.jpg",
    featured: true,
    status: "WIP",
  },
  {
    id: "padosipro-nano",
    slug: "padosipro-nano",
    codename: "PADOSIPRO_NANO",
    title: "PadosiPronano",
    description:
      "Household lifestyle management service with a FastAPI backend and Flutter mobile app. Residents submit what the household needs and a dedicated lifestyle manager gets it done.",
    longDescription:
      "PadosiPro-nano is a web and mobile lifestyle management application pairing an async FastAPI backend with a Flutter mobile client. Uses SQLite for storage, Redis for OTP resend cooldowns, JWT auth with bcrypt, Mailpit for local OTP emails, and Docker Compose for running the backend.",
    tech: ["Flutter", "Dart", "FastAPI", "Python", "SQLite", "Redis", "Docker"],
    githubUrl: "https://github.com/ksploitx/PadosiPro-nano",
    youtubeUrl: "https://youtu.be/pwDvc-RtCT0",
    coverImage: "/images/projects/cover-padosipro-nano.jpg",
    ambientBackdrop: true,
    featured: false,
    status: "DEVELOPED",
  },
  {
    id: "greenspulse",
    slug: "greenspulse",
    codename: "GREENSPULSE",
    title: "GreensPulse",
    description:
      "Enterprise ESG management platform for tracking emissions, CSR activities, compliance audits, gamified employee challenges, and AI-powered reporting from one dashboard.",
    longDescription:
      "EcoSphere (internally Green-Pulse) is a full-stack enterprise ESG management platform for tracking, reporting, and improving Environmental, Social, and Governance performance across departments. Built with a Next.js 16, TypeScript, Tailwind CSS v4, and Recharts frontend backed by FastAPI, Prisma, and PostgreSQL.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Prisma",
      "PostgreSQL",
      "Recharts",
    ],
    githubUrl: "https://github.com/mro-nerd/green-pulse",
    youtubeUrl: "https://youtu.be/prpVq-jl4MU?si=hvKpyF6NrD97YhBp",
    coverImage: "/images/projects/greenspulse/dashboard.jpg",
    coverImages: [
      "/images/projects/greenspulse/dashboard.jpg",
      "/images/projects/greenspulse/environmental.jpg",
      "/images/projects/greenspulse/social.jpg",
      "/images/projects/greenspulse/governance.jpg",
      "/images/projects/greenspulse/gamification.jpg",
      "/images/projects/greenspulse/reports.jpg",
    ],
    containImage: true,
    featured: false,
    status: "DEVELOPED",
  },
  {
    id: "weave",
    slug: "weave",
    codename: "WEAVE",
    title: "Weave",
    description:
      "High-performance, multi-agent LLM orchestration system designed for reliability and observability. Robust framework for managing complex agentic workflows with strict token budget enforcement, detailed tool/agent execution logging, and automated evaluation tracking.",
    longDescription:
      "Weave is a high-performance, multi-agent LLM orchestration system designed for reliability and observability. It provides a robust framework for managing complex agentic workflows with strict token budget enforcement, detailed tool/agent execution logging, and automated evaluation tracking. Built with FastAPI, LangGraph, and Celery for scalable agent orchestration.",
    tech: ["Python", "FastAPI", "LangGraph", "Celery", "Redis", "PostgreSQL"],
    githubUrl: "https://github.com/ksploitx/weave",
    coverImage: "/images/projects/cover-weave.png",
    containImage: true,
    featured: true,
    status: "DEVELOPED",
  },
  {
    id: "data-sanity",
    slug: "data-sanity",
    codename: "DATA_SANITY",
    title: "Data Sanity",
    description:
      "RAG-ready AI dataset pipeline with LLM-powered data cleaning and Exa semantic search integration. Transforms raw data into high-quality, vectorized datasets for ML workflows.",
    longDescription:
      "Data Sanity is an end-to-end data preparation pipeline designed for AI/ML workflows. It leverages LangChain for intelligent data cleaning, FastAPI for the serving layer, pgvector for efficient vector storage, and Exa's semantic search API for contextual data enrichment. The pipeline ensures datasets are RAG-ready with minimal manual intervention.",
    tech: ["Python", "LangChain", "FastAPI", "pgvector", "Exa"],
    githubUrl: "https://github.com/ksploitx/DataSanity",
    coverImage: "/images/projects/cover-datasanity.png",
    containImage: true,
    featured: true,
    status: "WIP",
  },
  {
    id: "autolingo",
    slug: "autolingo",
    codename: "AUTOLINGO",
    title: "AutoLingo",
    description:
      "Zero-config localization for Flutter apps. Go from English-only to 20+ languages in under 5 minutes — no ARB files to write, no translation keys to manage. Published on pub.dev.",
    longDescription:
      "AutoLingo is a developer-first CLI tool built in Dart that streamlines the tedious process of managing multilingual support in Flutter applications. Powered by Lingo.dev, it auto-generates ARB files, handles translation key extraction, and provides a seamless workflow for maintaining translations across multiple locales. Published and maintained on pub.dev.",
    tech: ["Dart", "Flutter", "CLI", "pub.dev"],
    githubUrl: "https://github.com/ksploitx/autolingo",
    liveUrl: "https://pub.dev/packages/autolingo",
    youtubeUrl: "https://youtu.be/qefoILrnuYA",
    coverImage: "/images/projects/cover-autolingo.png",
    containImage: true,
    featured: true,
    status: "DEPLOYED",
  },
  {
    id: "ace",
    slug: "ace",
    codename: "ACE",
    title: "Autism Care EcoSystem",
    description:
      "Flutter & Supabase mobile app bridging parents and clinicians. AI-driven game-based developmental assessments (M-CHAT, emotion recognition, eye contact), real-time therapy tracking, and progress dashboards for continuous autism care.",
    longDescription:
      "ACE is a comprehensive mobile platform for autism care. It provides AI-powered screening via M-CHAT assessments, emotion recognition games using Google ML Kit and TensorFlow, real-time therapy action tracking, clinical messaging between doctors and parents, and AI-generated session summaries via OpenRouter. Built with Flutter and Supabase with edge functions.",
    tech: ["Flutter", "Dart", "Supabase", "PyTorch", "TensorFlow", "LangChain"],
    githubUrl: "https://github.com/mro-nerd/SolveIt",
    // TODO: Add youtubeUrl once provided (README embeds a GitHub-hosted video asset).
    coverImage: "/images/projects/cover-ace-banner.jpg",
    featured: true,
    status: "DEVELOPED",
  },
  {
    id: "workbench-rbac",
    slug: "workbench-rbac",
    codename: "WORKBENCH_RBAC",
    title: "Workbench RBAC",
    description:
      "Admin panel for managing roles, permissions, and user access in a workspace. Create custom roles with granular permissions, edit them via a visual matrix, assign multiple roles to users, and preview effective (merged) permissions.",
    longDescription:
      "A role-based access control (RBAC) admin panel for managing team permissions. Create custom roles with granular permissions across projects, tasks, members, billing, and settings. Edit permissions through a visual matrix with per-action toggles. Assign multiple roles to users and preview their effective permissions — resolved as the union of all assigned roles (additive, never subtracted). Uses in-memory data — no database or environment variables needed.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Lucide React"],
    githubUrl: "https://github.com/ksploitx/workbench-rbac",
    youtubeUrl: "https://youtu.be/wX1tTIXmuAg",
    coverImage: "/images/projects/cover-workbench-rbac.png",
    containImage: true,
    featured: true,
    status: "DEVELOPED",
  },
  {
    id: "support-ticket-classifier",
    slug: "support-ticket-classifier",
    codename: "TICKET_CLASSIFIER",
    title: "Support Ticket Classifier",
    description:
      "Hybrid rule + ML + LLM-fallback system for classifying support tickets into 6 categories. 3-tier architecture balancing speed, cost, and accuracy with a configurable confidence threshold and toggle-able AI fallback.",
    longDescription:
      "A multi-tiered ticket classification system balancing speed, cost, and accuracy. Tier 1 uses rule-based keyword matching for instant classification. Tier 2 falls back to a CalibratedClassifierCV-wrapped LinearSVC model (TF-IDF vectorized) for confidence-scored predictions. Tier 3 optionally routes low-confidence tickets to an LLM (via OpenRouter) as a safety net for ambiguous cases. Includes a Next.js frontend with a toggle to enable/disable the AI fallback tier.",
    tech: ["Python", "FastAPI", "scikit-learn", "Next.js", "TypeScript", "Tailwind CSS", "Docker", "OpenRouter"],
    githubUrl: "https://github.com/ksploitx/support-ticket-classifier",
    coverImage: "/images/projects/cover-ticket-classifier.png",
    containImage: true,
    ambientBackdrop: true,
    featured: true,
    status: "DEVELOPED",
  },
  {
    id: "ksploitx-portfolio",
    slug: "ksploitx-portfolio",
    codename: "KSPLOITX://",
    title: "KSPLOITX Portfolio",
    description:
      "Hacker-terminal themed developer portfolio built with Next.js 16, Framer Motion, and TypeScript. Features matrix rain effects, interactive photo clusters, GitHub contribution heatmap, resume preview modal, and a full-screen terminal overlay.",
    longDescription:
      "A high-performance developer portfolio with a dark hacker-terminal aesthetic. Built on Next.js 16 with Turbopack, featuring scroll-driven Framer Motion animations, a dynamic photo cluster with corner-bracket hover effects, GitHub contribution heatmap integration, interactive resume preview with PDF embed, skill matrix with branded SVG icons, and a responsive timeline. Designed for maximum visual impact and engagement.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/ksploitx/ksploit",
    liveUrl: "https://ksploitx.pages.dev",
    coverImage: "/images/projects/cover-portfolio.png",
    featured: true,
    status: "DEPLOYED",
  },
  {
    id: "pi-sentinel",
    slug: "pi-sentinel",
    codename: "PI_SENTINEL",
    title: "Pi Sentinel",
    description:
      "Raspberry Pi-based network vulnerability scanner with live CVE matching. Real-time threat detection powered by WebSockets and Aircrack-ng integration.",
    longDescription:
      "Pi Sentinel transforms a Raspberry Pi into a portable network security auditing station. It performs automated vulnerability scanning, cross-references findings with live CVE databases, and streams results in real-time via WebSockets. The Flask-based dashboard provides an intuitive interface for monitoring network health and identifying attack vectors.",
    tech: ["Python", "Flask", "Aircrack-ng", "WebSockets", "Raspberry Pi"],
    githubUrl: "https://github.com/ksploitx/PiSentinel",
    coverImage: "/images/projects/cover-pisentinel.png",
    featured: true,
    status: "DEPLOYED",
  },
];

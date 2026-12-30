export type ProjectCategory = "web" | "crm-ai" | "tools" | "automation";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: "Production" | "Active" | "Internal" | "Blueprint";
  description: string;
  highlights: string[];
  stack: string[];
  year: string;
}

export const CATEGORIES: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Websites" },
  { key: "crm-ai", label: "CRM & AI" },
  { key: "tools", label: "Dev Tools" },
  { key: "automation", label: "n8n Automation" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "provisa-crm-v2",
    title: "ProVisa Bangkok CRM",
    subtitle: "Enterprise Visa & Immigration CRM",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Production",
    description:
      "End-to-end enterprise management system for visa consultation and immigration workflows, featuring a Staff Workspace, Customer Portal, document management, invoicing, WhatsApp Cloud API, and an AI assistant.",
    highlights: [
      "Staff Workspace (2FA, Leads, Applications, Finance)",
      "Self-service Customer Portal for status tracking and document uploads",
      "WhatsApp Cloud API webhooks with Groq AI lead qualification",
    ],
    stack: ["Node.js", "Express", "TypeScript", "React 18", "Ant Design", "PostgreSQL", "Docker"],
    year: "2026",
  },
  {
    id: "odysight-crm-v2",
    title: "Odysight / Smile Clean CRM",
    subtitle: "High-Performance Go + Astro CRM",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Production",
    description:
      "Next-generation CRM engineered for speed and reliability, pairing a Go REST API with an Astro/Vue 3 SSR frontend and Supabase PostgreSQL deployed on Railway.",
    highlights: [
      "Clean, low-latency Go 1.27 Chi REST API",
      "Astro + Vue 3 SSR behind a Caddy 2 reverse proxy",
      "Automated deployments on Railway with Supabase Postgres",
    ],
    stack: ["Go", "Chi", "Astro", "Vue 3", "Supabase", "PostgreSQL", "Caddy", "Railway"],
    year: "2026",
  },
  {
    id: "tor-intel-ai",
    title: "TOR-Intel-AI",
    subtitle: "Thai Government Procurement Intelligence",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Active",
    description:
      "AI-powered analyzer for 100+ page government tender (TOR / e-bidding) PDFs. Extracts budgets, deadlines, compliance checklists, and contract dealbreakers with multi-tab Excel export.",
    highlights: [
      "Long-document PDF analysis via Google GenAI SDK (Gemini 2.5 Flash / Pro)",
      "e-bidding eligibility checklist with risk severity tagging (FATAL to LOW)",
      "Automated 5-tab formatted Excel reports built with openpyxl",
    ],
    stack: ["Python", "Streamlit", "Gemini API", "Pydantic", "PyMuPDF", "openpyxl"],
    year: "2026",
  },
  {
    id: "provisabangkok-web",
    title: "ProVisa Bangkok Website",
    subtitle: "Corporate Site + Headless CMS",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    description:
      "Corporate website for a visa and immigration advisory firm, with self-managed content via Keystatic CMS, Nodemailer contact forms, and technical SEO.",
    highlights: [
      "Next.js 16 + React 19 + Tailwind CSS 4 architecture",
      "Keystatic CMS for articles and service pages",
      "Nodemailer inquiry pipeline with SEO-optimized structure",
    ],
    stack: ["Next.js 16", "React 19", "Keystatic CMS", "Tailwind 4", "Nodemailer"],
    year: "2026",
  },
  {
    id: "smilecleanthailand-web",
    title: "Smile Clean Thailand",
    subtitle: "Interactive 3D & Multi-language Web",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    description:
      "Modern cleaning service website with smooth interactive UX, multi-language support (i18n), Three.js 3D visuals, and an integrated booking flow.",
    highlights: [
      "Interactive 3D visuals powered by Three.js",
      "Multi-language support (i18n) and online booking form",
      "Unit-tested with Node Test Runner and tsx",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Three.js", "TypeScript", "i18n"],
    year: "2026",
  },
  {
    id: "mintra-international-web",
    title: "Mintra International",
    subtitle: "Modern Business Website",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    description:
      "Clean, responsive corporate website built with Next.js 16 and Tailwind CSS 4 (Turbopack), focused on fast page loads and maintainable code.",
    highlights: [
      "Next.js 16 + React 19 + Turbopack build pipeline",
      "Responsive layout tailored for mobile and desktop",
      "Lightweight design system with Tailwind CSS 4",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind 4", "TypeScript"],
    year: "2026",
  },
  {
    id: "web-audit-engine",
    title: "Web Audit Engine",
    subtitle: "Automated Security, SEO & UX CLI",
    category: "tools",
    categoryLabel: "Dev Tools",
    status: "Internal",
    description:
      "Automated CLI quality and security auditor covering HTTP security headers, performance, mobile UX, and SEO using headless Playwright.",
    highlights: [
      "Single-command CLI (`web-audit`) with concise reporting",
      "Real browser checks via Playwright for DOM and network inspection",
      "Built to accelerate pre-release audits before production deploys",
    ],
    stack: ["TypeScript", "Playwright", "Node.js", "Commander", "Axios"],
    year: "2026",
  },
  {
    id: "n8n-lead-automation",
    title: "Multi-Channel Lead & Chat Automation",
    subtitle: "35 Connected Workflows · 19 Active in Production",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Active",
    description:
      "Full-scale automation ecosystem across 3 n8n instances totaling 35 workflows (19 active in production) supporting real estate, automotive, cleaning, and visa operations.",
    highlights: [
      "Real Estate LINE OA Bots (14 active): Condo Thai, Property Cloud TH, @rent24, @pccenter, and @condo channels",
      "Automotive & Social Lead (5 active): 4 car-buying channels + Facebook webhook automation",
      "Operations workflows: WhatsApp AI Chatbot, ProVisa, SmileClean, and old-lead follow-up",
    ],
    stack: ["n8n", "Webhooks", "LINE OA API", "Facebook API", "WhatsApp API"],
    year: "2026",
  },
  {
    id: "n8n-real-estate-ai",
    title: "Real Estate AI Pipeline & Scrapers",
    subtitle: "Apify + FB Groups + LINE → Sheets / FB / Web",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Active",
    description:
      "End-to-end real estate automation suite combining property scrapers (Facebook Groups & Marketplace via Apify) with an AI content pipeline triggered from LINE.",
    highlights: [
      "Automated property collectors for Condos, Offices, Warehouses/Factories, and FB Marketplace",
      "LINE → AI Extraction → FB caption & web description → Google Sheets → LINE reply",
      "Modular workflow architecture separated by property type for easy scaling",
    ],
    stack: ["n8n", "Apify", "LINE Messaging API", "AI Extraction", "Google Sheets"],
    year: "2026",
  },
  {
    id: "n8n-project-library",
    title: "n8n Production Workflow Library",
    subtitle: "7 Reusable Automation Modules",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Internal",
    description:
      "Categorized library of production-ready automation workflows backed by runtime audits and security migration docs for rapid reuse across client projects.",
    highlights: [
      "Chatbot & Messaging, CRM Leads, Content & Social, E-Commerce Ops",
      "Email AI, Security Monitoring, and Separated Modular Workflows",
      "Documented with Production Setup, Node Audit, and Security Migration guides",
    ],
    stack: ["n8n", "REST API", "Security Audit", "Automation Architecture"],
    year: "2026",
  },
];

export const STATS = [
  { label: "Web & App Projects", value: "7+" },
  { label: "Connected n8n Workflows", value: "35" },
  { label: "n8n Library Workflows", value: "33" },
  { label: "Core Stack", value: "TS / Go / Py" },
];

export interface WorkflowGroup {
  category: string;
  count: number;
  items: string[];
}

export const N8N_LIBRARY: WorkflowGroup[] = [
  {
    category: "Content & AI Media",
    count: 13,
    items: [
      "AI Image Generator from Form",
      "Automated Product Image Generator from Sheets",
      "Multi-Scene Product Promo Video Generator",
      "Veo Product Video Generator (KIE Veo)",
      "AI UGC Product Video Generator",
      "Unified AI Image & Video Hub",
      "Automated Social Media Post Queue",
      "AI E-Book Generator",
      "AI News & RSS Summarizer",
      "Facebook Content & Posting Manager",
      "AI SEO Article Generator",
      "Automated Podcast Video Production",
      "AI Prompt Generator & Optimizer",
    ],
  },
  {
    category: "Chatbots & Messaging",
    count: 6,
    items: [
      "Telegram Voice/Video Transcription & Reply Bot",
      "Facebook Messenger AI Chatbot",
      "Facebook & LINE Contractor Chatbot",
      "LINE Game Top-Up Shop Chatbot",
      "LINE Translation & Note-Taking Assistant",
      "Website Summarizer & Q&A Bot",
    ],
  },
  {
    category: "CRM, Payments & Real Estate",
    count: 3,
    items: [
      "Facebook Payment Slip Verification",
      "Knowledge-Base Sales Assistant",
      "Real Estate Lead Intake & Customer Manager",
    ],
  },
  {
    category: "E-Commerce & Operations",
    count: 3,
    items: [
      "Product & Variant Categorization",
      "Automated Product Data Manager",
      "Automated Shipping Invoice Processor",
    ],
  },
  {
    category: "Email & Document AI",
    count: 3,
    items: [
      "AI Gmail Categorization & Automation",
      "Email RAG Search & Q&A",
      "Google Drive File Summarizer",
    ],
  },
  {
    category: "Security & Monitoring",
    count: 3,
    items: [
      "LINE Threat Intelligence Chatbot",
      "Alert Triage & IP Enrichment",
      "Wazuh Security Alert Analyzer",
    ],
  },
  {
    category: "R&D / Experiments",
    count: 2,
    items: [
      "Fal AI Video Experiment",
      "Product Video Generation Prototype",
    ],
  },
];

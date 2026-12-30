export type ProjectCategory = "web" | "crm-ai" | "tools" | "automation";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: "Production" | "Active" | "Internal" | "Blueprint";
  featured?: boolean;
  impact: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  year: string;
}

export const CATEGORIES: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "crm-ai", label: "CRM & AI" },
  { key: "automation", label: "n8n Automation" },
  { key: "web", label: "Websites" },
  { key: "tools", label: "Dev Tools" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "provisa-crm-v2",
    title: "ProVisa Bangkok CRM",
    subtitle: "Enterprise Visa & Immigration CRM",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Production",
    featured: true,
    impact: "End-to-End Staff + Client Portal",
    summary:
      "Full visa operations platform uniting 2FA staff workflows, client self-service, WhatsApp Cloud API, and Groq AI lead qualification.",
    description:
      "End-to-end enterprise management system for visa consultation and immigration workflows, featuring a Staff Workspace, Customer Portal, document management, invoicing, WhatsApp Cloud API, and an AI assistant.",
    problem:
      "Visa cases, client documents, appointments, and invoices were fragmented across chats and spreadsheets, slowing staff response times and creating follow-up gaps.",
    solution:
      "Built a unified TypeScript/Express backend backed by PostgreSQL & Sequelize, paired with a React + Ant Design staff workspace, self-service customer portal, WhatsApp webhook ingestion, and Groq AI triage.",
    outcome:
      "Centralized full case lifecycle from first inquiry to invoice settlement, enabling clients to upload documents and track status without manual staff chasing.",
    highlights: [
      "Staff Workspace with session auth, bcrypt, 2FA, leads, applications, and finance modules",
      "Self-service Customer Portal for status tracking, document upload/verification, and payment slips",
      "Appointment scheduling with reminders plus secure staff-to-client messaging",
      "WhatsApp Cloud API webhook integrated with Groq AI for automated lead qualification",
      "Containerized behind Caddy 2 reverse proxy with Docker Compose",
    ],
    stack: ["Node.js", "Express", "TypeScript", "React 18", "Ant Design", "PostgreSQL", "Sequelize", "Caddy", "Docker"],
    year: "2026",
  },
  {
    id: "n8n-lead-automation",
    title: "Multi-Channel Lead & Chat Automation",
    subtitle: "35 Connected Workflows · 19 Active in Production",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Active",
    featured: true,
    impact: "35 Workflows · 19 Active",
    summary:
      "Three production n8n instances automating LINE OA, Facebook, and WhatsApp lead intake across real estate, automotive, and service brands.",
    description:
      "Full-scale automation ecosystem across 3 n8n instances totaling 35 workflows (19 active in production) supporting real estate, automotive, cleaning, and visa operations.",
    problem:
      "High-volume inbound leads arrived across dozens of LINE OA accounts, Facebook pages, and WhatsApp chats, making instant reply and consistent capture impossible by hand.",
    solution:
      "Architected modular, webhook-driven n8n workflows isolated per brand/channel with shared AI processing patterns, structured database/sheet logging, and automated follow-up triggers.",
    outcome:
      "19 active production workflows handle real-time lead intake, instant responses, and cross-channel routing 24/7 while keeping maintenance isolated per account.",
    highlights: [
      "Real Estate LINE OA Bots (14 active): Condo Thai, Property Cloud TH, @rent24, @pccenter, and 10+ @condo channels",
      "Automotive Lead Intake (4 active): dedicated multi-channel car-buying workflows",
      "Social Webhook Automation (1 active): automated Facebook message ingestion & handling",
      "Operations & AI Assistants: WhatsApp AI Chatbot, ProVisa, SmileClean, and old-lead re-engagement",
    ],
    stack: ["n8n", "Webhooks", "LINE OA API", "Facebook API", "WhatsApp API", "REST API"],
    year: "2026",
  },
  {
    id: "odysight-crm-v2",
    title: "Odysight / Smile Clean CRM",
    subtitle: "High-Performance Go + Astro CRM",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Production",
    impact: "Go 1.27 + Astro SSR",
    summary:
      "Low-latency CRM pairing a Go Chi REST API with an Astro/Vue 3 SSR frontend behind Caddy 2 on Railway and Supabase Postgres.",
    description:
      "Next-generation CRM engineered for speed and reliability, pairing a Go REST API with an Astro/Vue 3 SSR frontend and Supabase PostgreSQL deployed on Railway.",
    problem:
      "Service operations needed a faster, lighter CRM with clean relational integrity and low-overhead cloud hosting compared to heavy monolithic stacks.",
    solution:
      "Engineered a Go 1.27 Chi API service paired with an Astro + Vue 3 SSR UI, Supabase Postgres schema migrations, and Caddy 2 routing deployed on Railway.",
    outcome:
      "Fast response times, minimal memory footprint, and clean separation between API logic, SSR frontend, and database migrations.",
    highlights: [
      "Clean, low-latency Go 1.27 Chi REST API with structured route layers",
      "Astro + Vue 3 SSR frontend for snappy page loads and interactive widgets",
      "Caddy 2 reverse proxy for clean TLS and routing configuration",
      "Automated Railway deployments backed by Supabase PostgreSQL",
    ],
    stack: ["Go", "Chi", "Astro", "Vue 3", "Supabase", "PostgreSQL", "Caddy", "Railway"],
    year: "2026",
  },
  {
    id: "tor-intel-ai",
    title: "TOR-Intel-AI",
    subtitle: "Government Procurement Intelligence",
    category: "crm-ai",
    categoryLabel: "CRM & AI",
    status: "Active",
    impact: "100+ Page PDF → 5-Tab Excel",
    summary:
      "Gemini-powered tender analyzer extracting budgets, deadlines, compliance risks, and dealbreakers into styled multi-tab Excel reports.",
    description:
      "AI-powered analyzer for 100+ page government tender (TOR / e-bidding) PDFs. Extracts budgets, deadlines, compliance checklists, and contract dealbreakers with multi-tab Excel export.",
    problem:
      "Reviewing Thai government TOR/e-bidding documents (100+ pages) manually takes hours and risks missing fatal eligibility criteria, penalties, or dealbreakers.",
    solution:
      "Built a Python + Streamlit app powered by Google GenAI SDK (Gemini 2.5 Flash/Pro) using strict Pydantic schemas, PyMuPDF preprocessing, and an openpyxl 5-tab Excel generator.",
    outcome:
      "Compresses tender screening into minutes with structured GO / CAUTION GO / NO-GO scoring, risk-tagged checklists, and executive-ready spreadsheets.",
    highlights: [
      "Project overview: allocated budget, median price, e-bidding deadlines, and executive summary",
      "Eligibility & compliance checklist tagged by risk severity (FATAL / HIGH / MEDIUM / LOW)",
      "Milestones, payment schedules, deliverables, and daily penalty/guarantee formulas",
      "Strategic Bidding Readiness Score (0–100) with Strengths vs. Red Flags",
      "Styled 5-tab Excel export with SUM formulas and an offline Mock Demo Mode",
    ],
    stack: ["Python", "Streamlit", "Gemini API", "Pydantic", "PyMuPDF", "openpyxl"],
    year: "2026",
  },
  {
    id: "n8n-real-estate-ai",
    title: "Real Estate AI Pipeline & Scrapers",
    subtitle: "Apify + FB Groups + LINE → Sheets / FB / Web",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Active",
    impact: "Scrapers + AI Copywriting",
    summary:
      "Automated property collectors feeding an AI pipeline that turns LINE messages into structured Sheets rows, FB captions, and web copy.",
    description:
      "End-to-end real estate automation suite combining property scrapers (Facebook Groups & Marketplace via Apify) with an AI content pipeline triggered from LINE.",
    problem:
      "Agents spent hours copying property listings across Facebook Groups, reformatting text, writing captions, and logging specs manually into Google Sheets.",
    solution:
      "Created separate collector workflows by property type (Condo, Office, Warehouse/Factory, Marketplace via Apify) plus a LINE-to-AI pipeline that parses raw listings and outputs ready-to-post copy.",
    outcome:
      "Turned repetitive multi-platform property intake and copywriting into a single-message LINE workflow backed by structured Sheets data.",
    highlights: [
      "FB Groups collectors segmented for Condos, Offices, and Warehouses/Factories",
      "FB Marketplace automated scraper powered by Apify actors",
      "LINE → AI structured extraction → FB caption & web description → Google Sheets → LINE reply",
      "Modular design so each property segment runs and scales independently",
    ],
    stack: ["n8n", "Apify", "LINE Messaging API", "AI Extraction", "Google Sheets"],
    year: "2026",
  },
  {
    id: "smilecleanthailand-web",
    title: "Smile Clean Thailand",
    subtitle: "Interactive 3D & Multi-language Web",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    impact: "3D + i18n + Booking",
    summary:
      "Multi-language cleaning service web app with interactive Three.js visuals, booking flow, and automated Node unit tests.",
    description:
      "Modern cleaning service website with smooth interactive UX, multi-language support (i18n), Three.js 3D visuals, and an integrated booking flow.",
    problem:
      "A modern cleaning brand needed to stand out visually while clearly guiding Thai and international customers straight to booking.",
    solution:
      "Built on Next.js 16, React 19, and Tailwind CSS 4 with Three.js 3D elements, structured i18n routing, SEO metadata, and unit tests via Node Test Runner + tsx.",
    outcome:
      "Delivered a polished, responsive multi-language storefront with interactive visuals and maintainable test coverage.",
    highlights: [
      "Interactive 3D hero/visual accents powered by Three.js",
      "Multi-language (i18n) content architecture for broader customer reach",
      "Streamlined service booking form with SEO-friendly markup",
      "Automated unit tests using Node Test Runner and tsx",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Three.js", "TypeScript", "i18n"],
    year: "2026",
  },
  {
    id: "provisabangkok-web",
    title: "ProVisa Bangkok Website",
    subtitle: "Corporate Site + Headless CMS",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    impact: "Next.js 16 + Keystatic CMS",
    summary:
      "SEO-tuned corporate advisory site with self-managed Keystatic CMS content and Nodemailer inquiry routing.",
    description:
      "Corporate website for a visa and immigration advisory firm, with self-managed content via Keystatic CMS, Nodemailer contact forms, and technical SEO.",
    problem:
      "The advisory team needed to publish visa updates and service guides frequently without waiting on developer deployments.",
    solution:
      "Combined Next.js 16 App Router with Keystatic CMS for git-backed content editing, Tailwind CSS 4 styling, and Nodemailer inquiry delivery.",
    outcome:
      "Fast, SEO-optimized corporate presence where non-technical staff can update pages and articles safely.",
    highlights: [
      "Keystatic CMS integration for schema-validated articles and services",
      "Next.js 16 + React 19 + Tailwind CSS 4 for high Core Web Vitals",
      "Server-side Nodemailer inquiry form with structured notifications",
    ],
    stack: ["Next.js 16", "React 19", "Keystatic CMS", "Tailwind 4", "Nodemailer"],
    year: "2026",
  },
  {
    id: "mintra-international-web",
    title: "Mintra International",
    subtitle: "Modern Business Website",
    category: "web",
    categoryLabel: "Websites",
    status: "Production",
    impact: "Turbopack + Tailwind 4",
    summary:
      "Fast, responsive corporate website built on Next.js 16 and Tailwind CSS 4 with a clean, maintainable component system.",
    description:
      "Clean, responsive corporate website built with Next.js 16 and Tailwind CSS 4 (Turbopack), focused on fast page loads and maintainable code.",
    problem:
      "Needed a crisp, mobile-first business website with zero bloated dependencies and easy future iteration.",
    solution:
      "Implemented a streamlined Next.js 16 + React 19 architecture using Tailwind CSS 4 and Turbopack for rapid builds and tiny CSS bundles.",
    outcome:
      "Clean, fast-loading corporate site ready for ongoing content and SEO expansion.",
    highlights: [
      "Next.js 16 + React 19 + Turbopack build pipeline",
      "Mobile-first responsive layouts across phones, tablets, and desktops",
      "Minimal Tailwind CSS 4 design tokens for effortless styling updates",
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
    impact: "Playwright CLI Auditor",
    summary:
      "One-command CLI auditing HTTP security headers, performance, mobile UX, and SEO via headless Playwright before deploy.",
    description:
      "Automated CLI quality and security auditor covering HTTP security headers, performance, mobile UX, and SEO using headless Playwright.",
    problem:
      "Manual pre-launch QA across security headers, mobile layout, SEO tags, and performance was repetitive and easy to overlook under tight deadlines.",
    solution:
      "Built a TypeScript CLI (`web-audit`) using Playwright, Axios, and Commander to inspect real browser renders and HTTP responses in one command.",
    outcome:
      "Standardized pre-release verification across client websites in seconds before going live.",
    highlights: [
      "Single-command CLI (`web-audit`) with readable terminal output",
      "Headless Playwright DOM, mobile viewport, and network checks",
      "Automated security header, SEO metadata, and performance checks",
    ],
    stack: ["TypeScript", "Playwright", "Node.js", "Commander", "Axios"],
    year: "2026",
  },
  {
    id: "n8n-project-library",
    title: "n8n Production Workflow Library",
    subtitle: "7 Reusable Automation Modules",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Internal",
    impact: "33 Audited Blueprints",
    summary:
      "Structured library of reusable workflows with runtime audits and security migration documentation across 7 domains.",
    description:
      "Categorized library of production-ready automation workflows backed by runtime audits and security migration docs for rapid reuse across client projects.",
    problem:
      "Rebuilding common chatbot, AI media, CRM, and security workflows from scratch for every project wasted engineering time and introduced credential risks.",
    solution:
      "Consolidated 33 workflows into 7 organized folders backed by production setup guides, node audits, runtime audits, and security migration docs.",
    outcome:
      "Created a reusable blueprint repository that accelerates delivery and enforces credential hygiene across new automation deployments.",
    highlights: [
      "7 structured domains: Chatbot/Messaging, Content/Social, CRM Leads, E-Commerce, Email AI, Security, Modular",
      "Accompanied by N8N_PRODUCTION_SETUP, PROJECT_01_NODE_AUDIT, and WORKFLOW_RUNTIME_AUDIT docs",
      "Includes SECURITY_MIGRATION guidelines separating credentials from workflow JSONs",
    ],
    stack: ["n8n", "REST API", "Security Audit", "Automation Architecture"],
    year: "2026",
  },
];

export const STATS = [
  { label: "n8n & Automation Experience", value: "2+ yrs" },
  { label: "Web & App Projects", value: "7+" },
  { label: "Connected n8n Workflows", value: "35" },
  { label: "n8n Library Blueprints", value: "33" },
];

export interface WorkflowBlueprint {
  name: string;
  detail: string;
  tags: string[];
  steps: string[];
}

export interface WorkflowGroup {
  category: string;
  description: string;
  count: number;
  items: WorkflowBlueprint[];
}

export const N8N_LIBRARY: WorkflowGroup[] = [
  {
    category: "Content & AI Media",
    description: "End-to-end generative pipelines for images, short-form video, podcasts, e-books, and social publishing.",
    count: 13,
    items: [
      { name: "AI Image Generator from Form", detail: "Receives form requests, generates AI images, and saves outputs automatically to Google Drive.", tags: ["Form", "AI Image", "Drive"], steps: ["Receive prompt & style via n8n Form Trigger", "Build structured image generation payload", "Call AI image generation API & poll result", "Upload generated image to Google Drive folder", "Return file URL and completion status"] },
      { name: "Automated Product Image Generator from Sheets", detail: "Reads product rows from Google Sheets and batch-creates matching visual assets.", tags: ["Sheets", "AI Image"], steps: ["Read pending product rows from Google Sheets", "Compose scene/lighting prompt per SKU", "Generate product visuals via AI image model", "Store outputs and update image URL back to Sheets"] },
      { name: "Multi-Scene Product Promo Video Generator", detail: "Generates multi-scene product clips and merges them into a finished promo video.", tags: ["Video", "AI Pipeline"], steps: ["Split product brief into multiple video scenes", "Generate AI video clip for each scene in sequence", "Merge clips and transitions into final promo video", "Archive final MP4 and return shareable link"] },
      { name: "Veo Product Video Generator (KIE Veo)", detail: "Produces AI product video clips via KIE Veo API and archives rendered files.", tags: ["KIE Veo", "Video"], steps: ["Accept product reference image & motion prompt", "Submit generation job to KIE Veo API", "Wait/poll until video rendering completes", "Download MP4 and archive to cloud storage"] },
      { name: "AI UGC Product Video Generator", detail: "Drafts UGC-style scripts and creates matching product video clips from source images.", tags: ["UGC", "Video AI"], steps: ["Read source product photo & target audience", "Generate conversational UGC hook and script via LLM", "Render matching video clip from image + script", "Save ready-to-post UGC clip with caption"] },
      { name: "Unified AI Image & Video Hub", detail: "Centralized router combining image/video generation tasks and multi-channel delivery.", tags: ["Router", "Multi-Channel"], steps: ["Receive unified request with media type & channel", "Route via Switch node to Image or Video sub-flow", "Execute selected AI model & track job status", "Deliver finished asset back to requester channel"] },
      { name: "Automated Social Media Post Queue", detail: "Reads scheduled queues from Google Sheets and handles video/social publishing.", tags: ["Sheets", "Scheduler"], steps: ["Cron/Schedule polls Google Sheets for due posts", "Validate media link, caption, and target platform", "Publish video/post through social platform API", "Mark row as Published with post ID & timestamp"] },
      { name: "AI E-Book Generator", detail: "Outlines chapters, writes full draft text, and generates accompanying e-book illustrations.", tags: ["LLM", "Publishing"], steps: ["Receive e-book topic and target audience", "Generate table of contents & chapter outline", "Loop chapters to draft full content via LLM", "Generate matching chapter illustrations", "Compile complete e-book assets for export"] },
      { name: "AI News & RSS Summarizer", detail: "Fetches RSS feeds, summarizes key stories with AI, and stores structured digests.", tags: ["RSS", "Summary AI"], steps: ["Fetch latest articles from configured RSS feeds", "Filter duplicates and clean article HTML/text", "Summarize key takeaways & sentiment via AI", "Save structured digest for review or publishing"] },
      { name: "Facebook Content & Posting Manager", detail: "Creates, queues, and manages automated content posting for Facebook Pages.", tags: ["Facebook", "Content"], steps: ["Read content brief or approved queue item", "Draft engaging Facebook caption & hashtags via AI", "Attach image/video asset from storage", "Publish or schedule post via Facebook Graph API", "Record status and post URL back to tracker"] },
      { name: "AI SEO Article Generator", detail: "Produces search-optimized long-form articles and supporting metadata automatically.", tags: ["SEO", "LLM"], steps: ["Accept target keyword and search intent", "Generate SEO outline, headings, and FAQ plan", "Draft long-form article plus meta title/description", "Format clean Markdown/HTML output for CMS"] },
      { name: "Automated Podcast Video Production", detail: "Builds audio/timeline tracks, renders podcast videos, and routes final assets.", tags: ["Audio", "Render"], steps: ["Prepare podcast script/segments and voice track", "Assemble audio and visual timeline JSON", "Trigger automated video rendering pipeline", "Verify final render and deliver to output folder"] },
      { name: "AI Prompt Generator & Optimizer", detail: "Takes structured form inputs and crafts refined prompts ready for image/video models.", tags: ["Prompting", "Form"], steps: ["Collect subject, style, camera, and mood via form", "Apply prompt-engineering template rules via LLM", "Generate polished positive/negative prompt variants", "Return copy-ready prompts to the user"] },
    ],
  },
  {
    category: "Chatbots & Messaging",
    description: "Multi-channel conversational bots across Telegram, Facebook Messenger, LINE OA, and web Q&A.",
    count: 6,
    items: [
      { name: "Telegram Voice/Video Transcription & Reply Bot", detail: "Accepts voice or video notes, transcribes speech, and replies directly in Telegram.", tags: ["Telegram", "ASR"], steps: ["Receive voice/video message via Telegram Webhook", "Download media file from Telegram servers", "Transcribe speech to text using ASR/AI model", "Generate concise reply or summary", "Send response back to user chat"] },
      { name: "Facebook Messenger AI Chatbot", detail: "Listens to inbound Facebook messages and generates context-aware AI replies.", tags: ["Facebook", "AI Agent"], steps: ["Verify and ingest Facebook Webhook event", "Load conversation context and business prompt", "Generate natural response with AI Agent", "Send reply back via Messenger Send API"] },
      { name: "Facebook & LINE Contractor Chatbot", detail: "Answers construction/contractor inquiries and logs customer details across both platforms.", tags: ["FB + LINE", "CRM"], steps: ["Receive customer inquiry from Facebook or LINE", "Normalize payload across both messaging channels", "Answer FAQ and extract project/contact details", "Log lead record into CRM/Sheets and confirm receipt"] },
      { name: "LINE Game Top-Up Shop Chatbot", detail: "Automated customer support assistant handling game top-up inquiries on LINE.", tags: ["LINE", "Support"], steps: ["Receive customer message on LINE OA webhook", "Match intent (packages, pricing, order status)", "Generate guided reply with AI + shop rules", "Reply via LINE Messaging API"] },
      { name: "LINE Translation & Note-Taking Assistant", detail: "Conversational helper that translates/explains sentences and saves structured notes.", tags: ["LINE", "Translate"], steps: ["Receive text message from user on LINE", "Detect command (translate, explain, or save note)", "Process with LLM for clear bilingual explanation", "Persist saved notes and reply immediately"] },
      { name: "Website Summarizer & Q&A Bot", detail: "Accepts any URL, scrapes page content, and answers user questions via AI.", tags: ["URL", "RAG"], steps: ["Receive target URL and optional user question", "Fetch webpage HTML and extract clean text", "Chunk context and pass to AI model", "Return structured summary or direct Q&A answer"] },
    ],
  },
  {
    category: "CRM, Payments & Real Estate",
    description: "Lead intake, OCR/slip verification, and knowledge-backed sales assistants.",
    count: 3,
    items: [
      { name: "Facebook Payment Slip Verification", detail: "Captures payment slip images/data from Facebook and verifies transaction details.", tags: ["OCR", "Payments"], steps: ["Receive payment slip image via Facebook webhook", "Extract amount, date, sender, and ref ID with OCR/Vision", "Cross-check extracted data against expected order rules", "Log verification result and notify staff/customer"] },
      { name: "Knowledge-Base Sales Assistant", detail: "Answers sales team and prospect questions grounded directly in an internal knowledge base.", tags: ["RAG", "Sales"], steps: ["Receive prospect or sales question", "Retrieve top matching chunks from knowledge base", "Generate grounded answer citing source facts", "Respond with clear next-step CTA"] },
      { name: "Real Estate Lead Intake & Customer Manager", detail: "Receives property leads, replies automatically, and organizes buyer records.", tags: ["Real Estate", "CRM"], steps: ["Ingest buyer/renter inquiry from messaging webhook", "Extract budget, location, and property preferences", "Send instant acknowledgment reply", "Create or update customer record in tracker/CRM"] },
    ],
  },
  {
    category: "E-Commerce & Operations",
    description: "Catalog enrichment, attribute management, and logistics invoice processing.",
    count: 3,
    items: [
      { name: "Product & Variant Categorization", detail: "Groups SKUs and variants automatically while generating structured product metadata.", tags: ["Catalog", "AI"], steps: ["Fetch raw SKU list and variant descriptions", "Classify categories, attributes, and parent groups via AI", "Validate normalized schema output", "Write grouped catalog back to database/Sheets"] },
      { name: "Automated Product Data Manager", detail: "Analyzes and updates product descriptions and attributes inside Google Sheets.", tags: ["Sheets", "Ops"], steps: ["Read unenriched product rows from Google Sheets", "Analyze specs and enrich missing copy/attributes", "Format clean marketplace-ready fields", "Update target columns in Sheets"] },
      { name: "Automated Shipping Invoice Processor", detail: "Reads, parses, and organizes shipping bills pulled from Google Drive and Sheets.", tags: ["OCR", "Drive"], steps: ["Watch or fetch shipping invoice files from Drive", "Extract carrier, tracking, weight, and fee via OCR/AI", "Normalize invoice rows into structured schema", "Append organized records into Google Sheets"] },
    ],
  },
  {
    category: "Email & Document AI",
    description: "Inbox automation, RAG email search, and automated document summarization.",
    count: 3,
    items: [
      { name: "AI Gmail Categorization & Automation", detail: "Classifies incoming Gmail threads and triggers downstream actions automatically.", tags: ["Gmail", "Classifier"], steps: ["Trigger on new incoming Gmail message", "Classify topic, urgency, and intent via AI", "Apply matching Gmail labels/folders", "Route priority items to downstream alert or draft"] },
      { name: "Email RAG Search & Q&A", detail: "Indexes emails into a searchable knowledge base for semantic question answering.", tags: ["RAG", "Email"], steps: ["Ingest and clean email threads into chunks", "Generate embeddings and upsert to vector/knowledge store", "Accept natural-language search query", "Retrieve relevant emails and synthesize cited answer"] },
      { name: "Google Drive File Summarizer", detail: "Fetches files from Google Drive, extracts text content, and produces AI summaries.", tags: ["Drive", "Summary"], steps: ["Fetch target document from Google Drive", "Extract raw text based on file type", "Summarize key points, decisions, and action items via AI", "Save or deliver concise summary report"] },
    ],
  },
  {
    category: "Security & Monitoring",
    description: "Threat-intelligence enrichment, alert triage, and SIEM incident automation.",
    count: 3,
    items: [
      { name: "LINE Threat Intelligence Chatbot", detail: "Accepts security queries via LINE and queries threat-intelligence APIs in real time.", tags: ["LINE", "Threat Intel"], steps: ["Receive IP, domain, hash, or URL query via LINE", "Validate IOC type and call threat-intelligence APIs", "Aggregate reputation score and risk indicators", "Reply with clean security briefing on LINE"] },
      { name: "Alert Triage & IP Enrichment", detail: "Parses raw security alerts and enriches suspicious IP addresses automatically.", tags: ["SOC", "IP Lookup"], steps: ["Ingest raw security alert payload via webhook", "Extract source/destination IPs and key metadata", "Enrich IP reputation, geo, and ASN via lookup APIs", "Score severity and output triaged alert"] },
      { name: "Wazuh Security Alert Analyzer", detail: "Enriches IOCs from Wazuh alerts, checks threat intel, and creates structured incidents.", tags: ["Wazuh", "SIEM"], steps: ["Receive Wazuh SIEM alert webhook", "Extract IOCs and map MITRE/rule context", "Query threat-intelligence feeds for confirmation", "Create structured incident record with recommended action"] },
    ],
  },
  {
    category: "R&D / Experiments",
    description: "Exploratory prototypes testing emerging AI video APIs and rendering pipelines.",
    count: 2,
    items: [
      { name: "Fal AI Video Experiment", detail: "Sandbox workflow benchmarking Fal video generation endpoints (legacy Veo node disabled).", tags: ["Fal AI", "R&D"], steps: ["Load test prompt and reference media", "Send generation request to Fal AI endpoint", "Inspect latency, cost, and output quality", "Log benchmark result (legacy Veo branch disabled)"] },
      { name: "Product Video Generation Prototype", detail: "Test harness for iterating on automated product video prompts and outputs.", tags: ["Prototype", "Video"], steps: ["Feed sample product data into test trigger", "Run prompt variation through video generation node", "Review output clip formatting and pacing", "Promote validated pattern to production hub"] },
    ],
  },
];

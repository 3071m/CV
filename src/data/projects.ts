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
  { key: "all", label: "ทั้งหมด" },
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
      "ระบบบริหารจัดการงานวีซ่าและลูกค้าระดับองค์กร ครบตั้งแต่ Staff Workspace, Customer Portal, ระบบเอกสาร, นัดหมาย, ใบแจ้งหนี้ ไปจนถึง WhatsApp Cloud API และ AI Assistant",
    highlights: [
      "Staff Workspace (2FA, Leads, Applications, Finance)",
      "Customer Portal ติดตามสถานะและอัปโหลดเอกสารด้วยตัวเอง",
      "WhatsApp Cloud API webhook + Groq AI คัดกรอง lead อัตโนมัติ",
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
      "ระบบ CRM รุ่นใหม่ที่ออกแบบเน้นความเร็วและเสถียรภาพ ใช้ Go API คู่กับ Astro/Vue 3 SSR และฐานข้อมูล Supabase PostgreSQL บน Railway",
    highlights: [
      "Go 1.27 Chi REST API โครงสร้างคลีนและตอบสนองเร็ว",
      "Astro + Vue 3 SSR พร้อม Caddy 2 Reverse Proxy",
      "Deployment อัตโนมัติบน Railway + Supabase Postgres",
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
      "ระบบ AI วิเคราะห์เอกสารประกวดราคา (TOR / e-bidding) ขนาดยาว 100+ หน้า สกัดงบประมาณ กำหนดการ ตรวจคุณสมบัติ และจุดตายสัญญา พร้อมส่งออก Excel หลายแท็บ",
    highlights: [
      "วิเคราะห์ PDF ยาวด้วย Google GenAI SDK (Gemini 2.5 Flash / Pro)",
      "ตรวจคุณสมบัติ e-bidding พร้อมจัดระดับความเสี่ยง (FATAL → LOW)",
      "ส่งออกรายงาน Excel 5 แท็บอัตโนมัติด้วย openpyxl",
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
      "เว็บไซต์บริษัทที่ปรึกษาวีซ่าและกฎหมายคนเข้าเมือง รองรับการจัดการเนื้อหาเองผ่าน Keystatic CMS พร้อมระบบส่งอีเมลติดต่อและโครงสร้าง SEO",
    highlights: [
      "Next.js 16 + React 19 + Tailwind CSS 4",
      "Keystatic CMS สำหรับจัดการบทความและบริการ",
      "ระบบฟอร์มติดต่อผ่าน Nodemailer พร้อมปรับแต่ง SEO",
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
      "เว็บไซต์บริการทำความสะอาดที่เน้นประสบการณ์ใช้งานลื่นไหล รองรับหลายภาษา (i18n) มีลูกเล่น 3D ด้วย Three.js และฟอร์มจองบริการ",
    highlights: [
      "Interactive 3D visual ด้วย Three.js",
      "รองรับหลายภาษา (i18n) และหน้าจองบริการ",
      "มี unit test ครอบคลุมด้วย Node Test Runner + tsx",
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
      "เว็บไซต์องค์กรสไตล์โมเดิร์น สร้างด้วย Next.js 16 และ Tailwind CSS 4 (Turbopack) เน้นความเร็วในการโหลดและโครงสร้างโค้ดที่ดูแลง่าย",
    highlights: [
      "Next.js 16 + React 19 + Turbopack build pipeline",
      "Responsive layout รองรับมือถือและเดสก์ท็อป",
      "Tailwind CSS 4 สำหรับ design system ที่เบากว่าเดิม",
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
      "เครื่องมือ CLI ตรวจสอบคุณภาพเว็บไซต์แบบอัตโนมัติ ครอบคลุม Security headers, Performance, Mobile UX และ SEO ด้วย Playwright",
    highlights: [
      "สั่งรันผ่าน CLI (`web-audit`) รายงานผลแบบกระชับ",
      "ใช้ Playwright จำลองการเปิดเว็บจริงและตรวจ DOM/network",
      "ออกแบบให้ประหยัดเวลา audit ก่อนขึ้น production",
    ],
    stack: ["TypeScript", "Playwright", "Node.js", "Commander", "Axios"],
    year: "2026",
  },
  {
    id: "n8n-lead-automation",
    title: "Multi-Channel Lead & Chat Automation",
    subtitle: "5 Active Production Workflows on n8n",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Active",
    description:
      "ชุด workflow อัตโนมัติบน n8n ที่เชื่อมต่อช่องทางแชทและโซเชียลมีเดียหลายช่องทางเพื่อรับ Lead, คัดกรองข้อความ และส่งต่อข้อมูลลูกค้าแบบเรียลไทม์",
    highlights: [
      "4 Production workflows สำหรับธุรกิจรับซื้อรถยนต์ (ครอบคลุมหลายช่องทาง/เพจ)",
      "1 Active Facebook webhook workflow สำหรับจัดการข้อความอัตโนมัติ",
      "แยก workflow ตามช่องทางเพื่อให้ดูแลและขยายต่อได้ง่าย",
    ],
    stack: ["n8n", "Webhooks", "Facebook API", "Messaging Automation"],
    year: "2026",
  },
  {
    id: "n8n-real-estate-ai",
    title: "Real Estate: LINE → AI → Sheets",
    subtitle: "AI Property Listing Pipeline",
    category: "automation",
    categoryLabel: "n8n Automation",
    status: "Blueprint",
    description:
      "Workflow ที่ให้เอเจนท์ส่งข้อความประกาศขายจาก Facebook เข้า LINE แล้วให้ AI สกัดข้อมูลอสังหาฯ เขียนแคปชัน FB และคำอธิบายเว็บ บันทึกลง Google Sheets และตอบกลับทันที",
    highlights: [
      "รับข้อความผ่าน LINE Webhook และให้ AI สกัดข้อมูลเป็นโครงสร้าง",
      "สร้างทั้ง Facebook caption และ web description อัตโนมัติ",
      "บันทึกลง Google Sheets และตอบกลับผลลัพธ์ทาง LINE",
    ],
    stack: ["n8n", "LINE Messaging API", "AI Extraction", "Google Sheets"],
    year: "2026",
  },
];

export const STATS = [
  { label: "Web & App Projects", value: "7+" },
  { label: "Active n8n Workflows", value: "5" },
  { label: "Core Stack", value: "TS / Go / Py" },
  { label: "Focus", value: "Full-Stack & AI" },
];

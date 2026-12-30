import type { Lang } from "@/components/LanguageContext";

export const UI_TEXT = {
  en: {
    nav: {
      projects: "Projects",
      workflows: "Workflows",
      stack: "Stack",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      badge: "AI Automation & Software Solutions Developer",
      name: "Nonpong Yukaew",
      tagline: "Practical AI automation & web solutions built to scale.",
      bio: "2+ years building n8n workflows and automated systems across AI Agents, API integrations, chatbots, OCR, databases, and full-stack web apps—owned end-to-end from analysis and design through testing and delivery.",
      ctaPrimary: "Explore Bento Work",
      ctaSecondary: "33 n8n Blueprints",
      overviewTitle: "system.overview",
      overviewLive: "live",
      overviewRows: [
        { k: "CRM Platforms", v: "ProVisa · Odysight", accent: "cyan" },
        { k: "AI Document Engine", v: "TOR-Intel-AI", accent: "cyan" },
        { k: "n8n Active Nodes", v: "19 prod / 35 total", accent: "emerald" },
        { k: "Blueprint Library", v: "33 workflows", accent: "cyan" },
      ],
    },
    stats: [
      { label: "n8n & Automation Experience", value: "2+ yrs" },
      { label: "Web & App Projects", value: "7+" },
      { label: "Connected n8n Workflows", value: "35" },
      { label: "n8n Library Blueprints", value: "33" },
    ],
    projects: {
      eyebrow: "Selected Work",
      title: "Featured Projects",
      hint: "Click any card to inspect architecture highlights and full stack.",
      details: "Details →",
      problem: "Problem",
      solution: "Solution",
      outcome: "Outcome",
      highlights: "Key Highlights",
      stack: "Tech Stack",
      categories: {
        all: "All",
        "crm-ai": "CRM & AI",
        automation: "n8n Automation",
        web: "Websites",
        tools: "Dev Tools",
      },
    },
    workflows: {
      eyebrow: "n8n Automation Catalog",
      title: "33 Audited Workflow Blueprints",
      hint: "Click any workflow to inspect its step-by-step execution flow.",
      searchPlaceholder: "Search workflows or tools...",
      flowBtn: "Flow →",
      modalLabel: "n8n Blueprint",
      stepsTitle: "How It Works (Step-by-Step)",
      emptyPrefix: "No workflows match",
    },
    stack: {
      eyebrow: "Capabilities",
      title: "Core Skills & Tech Stack",
      cards: [
        {
          title: "Automation & AI",
          items:
            "n8n, AI Agents, Machine Learning, AI, OCR, LINE Chatbot, WhatsApp & Facebook API, Gemini / Groq",
        },
        {
          title: "Web & Backend",
          items:
            "React, Next.js 16, Express.js, Laravel Framework, Python, Go (Chi), Astro, Vue 3, TypeScript, HTML, C++, C#, Java",
        },
        {
          title: "Data & Infrastructure",
          items:
            "MySQL, PostgreSQL, Supabase, Docker, Linux, Caddy, Railway, RapidMiner, REST API Integration",
        },
        {
          title: "IoT & Connected Systems",
          items:
            "MQTT, Node-RED, Arduino, Wokwi, Unity, IoT Prototyping & Sensor-to-Cloud Automation",
        },
      ],
    },
    education: {
      eyebrow: "Background",
      title: "Education",
      items: [
        {
          period: "2021 – 2025",
          school: "Sripatum University",
          major: "Faculty of Information Technology",
          gpa: "GPA: 2.71",
        },
        {
          period: "2018 – 2021",
          school: "Charansanitwong College",
          major: "Computer Graphics Department",
          gpa: "GPA: 3.16",
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Open for software engineering, AI tooling, and workflow automation projects.",
      copyEmail: "Copy Email",
      copied: "Copied ✓",
    },
  },
  th: {
    nav: {
      projects: "ผลงาน",
      workflows: "เวิร์กโฟลว์",
      stack: "ทักษะ",
      education: "การศึกษา",
      contact: "ติดต่อ",
    },
    hero: {
      badge: "นักพัฒนาระบบ AI Automation & Software Solutions",
      name: "Nonpong Yukaew",
      tagline: "สร้างระบบอัตโนมัติและเว็บแอปที่ใช้งานได้จริงและต่อยอดได้",
      bio: "มีประสบการณ์พัฒนา n8n Workflow และระบบอัตโนมัติมากกว่า 2 ปี ครอบคลุม AI Agent, API Integration, Chatbot, OCR, Database และ Web Application พร้อมดูแลตั้งแต่วิเคราะห์ ออกแบบ พัฒนา ทดสอบ และส่งมอบ มุ่งเน้นสร้างระบบที่ตอบโจทย์ธุรกิจ ใช้งานได้จริง และต่อยอดได้ในอนาคต",
      ctaPrimary: "ดูผลงานเด่น",
      ctaSecondary: "33 n8n Blueprints",
      overviewTitle: "system.overview",
      overviewLive: "ใช้งานจริง",
      overviewRows: [
        { k: "ระบบ CRM", v: "ProVisa · Odysight", accent: "cyan" },
        { k: "ระบบวิเคราะห์เอกสาร AI", v: "TOR-Intel-AI", accent: "cyan" },
        { k: "n8n Workflows ที่ทำงานอยู่", v: "19 active / 35 รวม", accent: "emerald" },
        { k: "คลัง Blueprint", v: "33 workflows", accent: "cyan" },
      ],
    },
    stats: [
      { label: "ประสบการณ์ n8n & Automation", value: "2+ ปี" },
      { label: "โปรเจกต์เว็บ & แอป", value: "7+" },
      { label: "n8n Workflows ที่เชื่อมต่อ", value: "35" },
      { label: "คลัง Blueprint ที่ผ่านการตรวจ", value: "33" },
    ],
    projects: {
      eyebrow: "Selected Work",
      title: "ผลงานที่พัฒนาจริง",
      hint: "คลิกที่การ์ดเพื่อดูปัญหา แนวทางแก้ไข ผลลัพธ์ และเทคโนโลยีที่ใช้",
      details: "ดูรายละเอียด →",
      problem: "ปัญหา",
      solution: "แนวทางแก้ไข",
      outcome: "ผลลัพธ์",
      highlights: "จุดเด่นสำคัญ",
      stack: "เทคโนโลยีที่ใช้",
      categories: {
        all: "ทั้งหมด",
        "crm-ai": "CRM & AI",
        automation: "n8n Automation",
        web: "เว็บไซต์",
        tools: "เครื่องมือ Dev",
      },
    },
    workflows: {
      eyebrow: "n8n Automation Catalog",
      title: "คลัง n8n Workflow ทั้ง 33 โปรเจกต์",
      hint: "คลิกที่เวิร์กโฟลว์ใดก็ได้เพื่อดูขั้นตอนการทำงานทีละขั้น",
      searchPlaceholder: "ค้นหาเวิร์กโฟลว์หรือเครื่องมือ...",
      flowBtn: "ดู Flow →",
      modalLabel: "n8n Blueprint",
      stepsTitle: "ขั้นตอนการทำงาน (Step-by-Step)",
      emptyPrefix: "ไม่พบเวิร์กโฟลว์ที่ตรงกับ",
    },
    stack: {
      eyebrow: "Capabilities",
      title: "ความสามารถ & เทคโนโลยีหลัก",
      cards: [
        {
          title: "Automation & AI",
          items:
            "n8n, AI Agents, Machine Learning, AI, OCR, LINE Chatbot, WhatsApp & Facebook API, Gemini / Groq",
        },
        {
          title: "Web & Backend",
          items:
            "React, Next.js 16, Express.js, Laravel Framework, Python, Go (Chi), Astro, Vue 3, TypeScript, HTML, C++, C#, Java",
        },
        {
          title: "Data & Infrastructure",
          items:
            "MySQL, PostgreSQL, Supabase, Docker, Linux, Caddy, Railway, RapidMiner, REST API Integration",
        },
        {
          title: "IoT & Connected Systems",
          items:
            "MQTT, Node-RED, Arduino, Wokwi, Unity, IoT Prototyping & Sensor-to-Cloud Automation",
        },
      ],
    },
    education: {
      eyebrow: "Background",
      title: "ประวัติการศึกษา",
      items: [
        {
          period: "2021 – 2025",
          school: "มหาวิทยาลัยศรีปทุม (Sripatum University)",
          major: "คณะเทคโนโลยีสารสนเทศ (Faculty of Information Technology)",
          gpa: "เกรดเฉลี่ย: 2.71",
        },
        {
          period: "2018 – 2021",
          school: "วิทยาลัยเทคโนโลยีจรัญสนิทวงศ์ (Charansanitwong College)",
          major: "สาขาคอมพิวเตอร์กราฟิก (Computer Graphics Department)",
          gpa: "เกรดเฉลี่ย: 3.16",
        },
      ],
    },
    contact: {
      title: "ติดต่อ",
      subtitle:
        "เปิดรับงานพัฒนาระบบ, AI Tools, API Integration และ n8n Workflow Automation",
      copyEmail: "คัดลอกอีเมล",
      copied: "คัดลอกแล้ว ✓",
    },
  },
} satisfies Record<Lang, unknown>;

export interface ProjectTextOverride {
  summary: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  impact: string;
}

export const PROJECTS_TH: Record<string, ProjectTextOverride> = {
  "provisa-crm-v2": {
    impact: "ระบบ Staff + Customer Portal ครบวงจร",
    summary:
      "ระบบจัดการงานวีซ่าครบวงจร รวม Staff Workspace (2FA), Portal ลูกค้า, WhatsApp Cloud API และ Groq AI คัดกรอง lead",
    description:
      "ระบบบริหารจัดการลูกค้าระดับองค์กรสำหรับธุรกิจที่ปรึกษาวีซ่า ครบตั้งแต่ Staff Workspace, Customer Portal, ระบบเอกสาร, นัดหมาย, ใบแจ้งหนี้ ไปจนถึง WhatsApp Cloud API และ AI Assistant",
    problem:
      "เคสวีซ่า เอกสารลูกค้า นัดหมาย และใบแจ้งหนี้กระจัดกระจายอยู่หลายแชทและไฟล์ ทำให้ตอบลูกค้าช้าและติดตามงานตกหล่น",
    solution:
      "พัฒนาระบบกลางด้วย Express/TypeScript + PostgreSQL คู่กับ React/Ant Design, Customer Portal, WhatsApp webhook และ Groq AI ช่วยคัดกรอง lead",
    outcome:
      "รวมวงจรการทำงานทั้งหมดไว้ที่เดียว ลูกค้าอัปโหลดเอกสารและติดตามสถานะเองได้ ลดงานตามเอกสารของทีมงาน",
  },
  "n8n-lead-automation": {
    impact: "35 Workflows · 19 Active",
    summary:
      "ระบบ n8n 3 instances รวม 35 workflows เชื่อม LINE OA, Facebook และ WhatsApp สำหรับธุรกิจอสังหาฯ รถยนต์ และบริการ",
    description:
      "ระบบอัตโนมัติขนาดใหญ่บน n8n จำนวน 3 instances รวม 35 workflows (ใช้งานจริง 19 ตัว) รองรับธุรกิจอสังหาริมทรัพย์ รับซื้อรถยนต์ คลีนนิ่ง และวีซ่า",
    problem:
      "Lead เข้ามาจากหลายบัญชี LINE OA, เพจ Facebook และ WhatsApp พร้อมกัน ทำให้ทีมตอบไม่ทันและเก็บข้อมูลไม่ครบ",
    solution:
      "ออกแบบ workflow แบบแยกโมดูลตามแบรนด์/ช่องทาง รับ webhook อัตโนมัติ ส่งต่อเข้า AI/ฐานข้อมูล และแจ้งเตือนทีมแบบเรียลไทม์",
    outcome:
      "19 workflow ทำงานตลอด 24 ชม. รับและคัดกรอง lead ได้ทันที พร้อมแยกดูแลแต่ละช่องทางได้ง่ายโดยไม่กระทบกัน",
  },
  "odysight-crm-v2": {
    impact: "Go 1.27 + Astro SSR",
    summary:
      "ระบบ CRM เน้นความเร็วสูง ใช้ Go Chi REST API คู่กับ Astro/Vue 3 SSR ผ่าน Caddy 2 บน Railway และ Supabase",
    description:
      "ระบบ CRM รุ่นใหม่ที่ออกแบบเพื่อความเร็วและความเสถียร ใช้ Go API คู่กับ Astro/Vue 3 SSR และฐานข้อมูล Supabase PostgreSQL บน Railway",
    problem:
      "ทีมปฏิบัติการต้องการระบบ CRM ที่เร็ว เบา และดูแลโครงสร้างฐานข้อมูลได้ง่ายกว่าระบบ monolith เดิม",
    solution:
      "พัฒนา Go 1.27 Chi API แยกชั้นชัดเจน คู่กับ Astro + Vue 3 SSR, Supabase migrations และ Caddy 2 reverse proxy บน Railway",
    outcome:
      "ตอบสนองเร็ว ใช้ทรัพยากรต่ำ และ deploy อัตโนมัติได้อย่างมั่นใจ",
  },
  "tor-intel-ai": {
    impact: "PDF 100+ หน้า → Excel 5 แท็บ",
    summary:
      "ระบบ AI วิเคราะห์เอกสาร TOR / e-bidding สกัดงบ กำหนดการ คุณสมบัติ และจุดตายสัญญา พร้อมส่งออก Excel",
    description:
      "ระบบวิเคราะห์เอกสารประกวดราคา (TOR / e-bidding) ขนาดยาว 100+ หน้า ขับเคลื่อนด้วย Gemini 2.5 Flash/Pro และ Streamlit",
    problem:
      "การอ่านเอกสาร TOR ยาวกว่า 100 หน้าด้วยมือใช้เวลานาน และเสี่ยงตกหล่นเงื่อนไขสำคัญหรือค่าปรับ",
    solution:
      "สร้างแอป Python + Streamlit เชื่อม Google GenAI SDK พร้อม Pydantic schema, PyMuPDF และส่งออกรายงาน Excel 5 แท็บอัตโนมัติ",
    outcome:
      "ย่นเวลาคัดกรอง TOR จากหลายชั่วโมงเหลือไม่กี่นาที พร้อมคะแนน GO / CAUTION GO / NO-GO และตารางตรวจสอบชัดเจน",
  },
  "n8n-real-estate-ai": {
    impact: "Scrapers + AI Copywriting",
    summary:
      "ระบบเก็บทรัพย์อัตโนมัติจาก FB Groups / Marketplace (Apify) คู่กับ LINE → AI → Google Sheets & แคปชัน",
    description:
      "ชุด workflow อสังหาฯ ครบวงจร ทั้งเก็บข้อมูลทรัพย์อัตโนมัติและแปลงโพสต์เป็นแคปชัน FB + รายละเอียดเว็บผ่าน LINE และ AI",
    problem:
      "เอเจนท์ต้องคัดลอกประกาศจากหลายกลุ่ม เขียนแคปชันใหม่ และกรอกลง Google Sheets ด้วยมือทุกวัน",
    solution:
      "แยก workflow เก็บทรัพย์ตามประเภท (คอนโด, สำนักงาน, โกดัง/โรงงาน, Marketplace) และสร้าง LINE → AI Extraction → Sheets → Reply",
    outcome:
      "ลดขั้นตอนงานซ้ำเหลือเพียงส่งข้อความเข้า LINE ครั้งเดียว ข้อมูลถูกจัดลงชีตและได้แคปชันพร้อมโพสต์ทันที",
  },
  "smilecleanthailand-web": {
    impact: "3D + หลายภาษา + ระบบจอง",
    summary:
      "เว็บไซต์บริการทำความสะอาดรองรับหลายภาษา (i18n) มีภาพ 3D จาก Three.js และฟอร์มจองบริการพร้อม unit tests",
    description:
      "เว็บไซต์บริการทำความสะอาดยุคใหม่ รองรับหลายภาษา (i18n) มีลูกเล่น 3D ด้วย Three.js และระบบจองบริการออนไลน์",
    problem:
      "ต้องการเว็บไซต์ที่โดดเด่นกว่าคู่แข่งและพาลูกค้าไทย/ต่างชาติไปยังขั้นตอนจองบริการได้ง่าย",
    solution:
      "พัฒนาด้วย Next.js 16, React 19, Tailwind CSS 4, Three.js และ i18n พร้อมเขียน unit tests ด้วย Node Test Runner",
    outcome:
      "ได้เว็บไซต์ที่ตอบสนองไว ใช้งานได้ทั้งมือถือและเดสก์ท็อป พร้อมโครงสร้างโค้ดที่ทดสอบและดูแลต่อได้",
  },
  "provisabangkok-web": {
    impact: "Next.js 16 + Keystatic CMS",
    summary:
      "เว็บไซต์องค์กรที่ปรับแต่ง SEO พร้อมระบบจัดการบทความเองผ่าน Keystatic CMS และฟอร์มติดต่อ Nodemailer",
    description:
      "เว็บไซต์บริษัทที่ปรึกษาวีซ่าและกฎหมายคนเข้าเมือง จัดการเนื้อหาได้เองผ่าน Keystatic CMS พร้อมระบบส่งอีเมลติดต่อ",
    problem:
      "ทีมงานต้องอัปเดตบทความและข้อมูลบริการวีซ่าบ่อยครั้งโดยไม่อยากรอให้นักพัฒนาแก้โค้ดทุกครั้ง",
    solution:
      "ใช้ Next.js 16 คู่กับ Keystatic CMS, Tailwind CSS 4 และฟอร์มติดต่อฝั่งเซิร์ฟเวอร์ผ่าน Nodemailer",
    outcome:
      "ทีมงานแก้ไขคอนเทนต์เองได้อย่างปลอดภัย เว็บโหลดเร็วและเป็นมิตรต่อ SEO",
  },
  "mintra-international-web": {
    impact: "Turbopack + Tailwind 4",
    summary:
      "เว็บไซต์ธุรกิจสไตล์โมเดิร์น สร้างด้วย Next.js 16 และ Tailwind CSS 4 เน้นความเร็วและการดูแลรักษาง่าย",
    description:
      "เว็บไซต์องค์กรที่เน้นความสะอาด โหลดเร็ว และรองรับทุกหน้าจอด้วย Next.js 16 + Turbopack",
    problem:
      "ต้องการเว็บไซต์ธุรกิจที่ดูมืออาชีพ โหลดไว ไม่มี dependency เกินจำเป็น และขยายต่อในอนาคตได้ง่าย",
    solution:
      "วางโครงสร้างแบบเบาด้วย Next.js 16, React 19 และ Tailwind CSS 4",
    outcome:
      "เว็บไซต์โหลดเร็ว แสดงผลสวยงามทั้งมือถือและเดสก์ท็อป พร้อมต่อยอด SEO ได้ทันที",
  },
  "web-audit-engine": {
    impact: "Playwright CLI Auditor",
    summary:
      "เครื่องมือ CLI ตรวจสอบ Security headers, Performance, Mobile UX และ SEO ด้วย Playwright ก่อนขึ้น production",
    description:
      "เครื่องมือตรวจสอบคุณภาพและความปลอดภัยเว็บไซต์อัตโนมัติแบบ CLI โดยใช้ headless Playwright",
    problem:
      "การตรวจ QA ก่อนปล่อยเว็บจริงทั้ง Security, SEO และมือถือด้วยมือใช้เวลานานและพลาดได้ง่าย",
    solution:
      "พัฒนา CLI (`web-audit`) ด้วย TypeScript, Playwright, Axios และ Commander ตรวจสอบจากเบราว์เซอร์จริงในคำสั่งเดียว",
    outcome:
      "สร้างมาตรฐานการตรวจสอบก่อน deploy ที่รันซ้ำได้ในไม่กี่วินาที",
  },
  "n8n-project-library": {
    impact: "33 Blueprints ที่ผ่าน Audit",
    summary:
      "คลัง workflow มาตรฐาน 7 หมวด พร้อมเอกสาร runtime audit และ security migration สำหรับนำกลับมาใช้ซ้ำ",
    description:
      "คลัง workflow ระดับ production ที่จัดหมวดหมู่และตรวจสอบ runtime/security ครบถ้วนเพื่อเร่งงานพัฒนา",
    problem:
      "การสร้าง chatbot, AI media, CRM หรือ security workflow ใหม่ซ้ำทุกโปรเจกต์ทำให้เสียเวลาและเสี่ยงหลุดเรื่อง credential",
    solution:
      "รวบรวม 33 workflows แยกเป็น 7 หมวด พร้อมเอกสาร Production Setup, Node Audit และ Security Migration",
    outcome:
      "ได้คลัง blueprint พร้อมใช้ซ้ำที่ช่วยส่งงานไวขึ้นและปลอดภัยขึ้นในทุกโปรเจกต์",
  },
};

export const WORKFLOW_CATEGORY_TH: Record<string, string> = {
  "Content & AI Media":
    "ไปป์ไลน์สร้างสื่ออัตโนมัติด้วย AI ทั้งภาพ วิดีโอสั้น พอดแคสต์ อีบุ๊ก และการโพสต์โซเชียล",
  "Chatbots & Messaging":
    "แชตบอตหลายช่องทางบน Telegram, Facebook Messenger, LINE OA และบอตสรุป/ถามตอบเว็บไซต์",
  "CRM, Payments & Real Estate":
    "รับและคัดกรอง lead อสังหาฯ ตรวจสลิปด้วย OCR และผู้ช่วยฝ่ายขายจากฐานความรู้",
  "E-Commerce & Operations":
    "จัดหมวดหมู่สินค้า อัปเดตข้อมูลในชีต และแยกข้อมูลบิลขนส่งอัตโนมัติ",
  "Email & Document AI":
    "จัดหมวดหมู่ Gmail ค้นหาอีเมลด้วย RAG และสรุปไฟล์เอกสารจาก Google Drive",
  "Security & Monitoring":
    "แชตบอตตรวจภัยคุกคาม คัดกรองแจ้งเตือน IP และวิเคราะห์ alert จาก Wazuh SIEM",
  "R&D / Experiments":
    "เวิร์กโฟลว์ทดลองและทดสอบโมเดลสร้างวิดีโอ AI รุ่นใหม่",
};

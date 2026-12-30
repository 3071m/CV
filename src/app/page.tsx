import ContactActions from "@/components/ContactActions";
import PortfolioClient from "@/components/PortfolioClient";
import WorkflowCatalogClient from "@/components/WorkflowCatalogClient";
import { STATS } from "@/data/projects";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030b14] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.2),rgba(14,116,144,0.08)_45%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-5xl px-6 py-10 sm:py-14">
        {/* Header / Nav */}
        <header className="flex items-center justify-between border-b border-cyan-950/80 pb-6">
          <a href="#" className="font-mono text-sm font-semibold tracking-tight text-cyan-100">
            nonpong.dev
          </a>
          <nav className="flex items-center gap-5 text-xs text-slate-400">
            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>
            <a href="#workflows" className="transition hover:text-cyan-300">
              Workflows
            </a>
            <a href="#stack" className="transition hover:text-cyan-300">
              Stack
            </a>
            <a href="#education" className="transition hover:text-cyan-300">
              Education
            </a>
            <a href="#contact" className="transition hover:text-cyan-300">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero with Above-the-Fold System Snapshot */}
        <section className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-3 py-1 text-xs text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              AI Automation &amp; Software Solutions Developer
            </div>

            <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
              Nonpong Yukaew
            </h1>
            <p className="mt-2 text-lg font-medium text-cyan-300 sm:text-xl">
              Practical AI automation &amp; web solutions built to scale.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              2+ years building n8n workflows and automated systems across AI Agents,
              API integrations, chatbots, OCR, databases, and full-stack web apps—owned
              end-to-end from analysis and design through testing and delivery.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-[#030b14] transition hover:bg-cyan-300"
              >
                Explore Bento Work
              </a>
              <a
                href="#workflows"
                className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
              >
                33 n8n Blueprints
              </a>
            </div>
          </div>

          {/* Visual Proof Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-cyan-500/25 bg-[#061526]/80 p-5 font-mono text-xs shadow-[0_0_50px_-20px_rgba(34,211,238,0.35)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-cyan-950/80 pb-3 text-[11px] text-slate-400">
                <span>system.overview</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  live
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between rounded-lg border border-cyan-950/80 bg-[#04101f]/80 px-3 py-2">
                  <span className="text-slate-400">CRM Platforms</span>
                  <span className="text-cyan-200">ProVisa · Odysight</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-cyan-950/80 bg-[#04101f]/80 px-3 py-2">
                  <span className="text-slate-400">AI Document Engine</span>
                  <span className="text-cyan-200">TOR-Intel-AI</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-cyan-950/80 bg-[#04101f]/80 px-3 py-2">
                  <span className="text-slate-400">n8n Active Nodes</span>
                  <span className="text-emerald-300">19 prod / 35 total</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-cyan-950/80 bg-[#04101f]/80 px-3 py-2">
                  <span className="text-slate-400">Blueprint Library</span>
                  <span className="text-cyan-200">33 workflows</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 border-y border-cyan-950/80 py-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold tracking-tight text-cyan-50">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Bento Grid + Detail Modal */}
        <PortfolioClient />

        {/* Searchable Accordion for 33 n8n Workflows */}
        <WorkflowCatalogClient />

        {/* Tech Stack Overview */}
        <section id="stack" className="border-t border-cyan-950/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Core Skills &amp; Tech Stack
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">Automation &amp; AI</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                n8n, AI Agents, Machine Learning, AI, OCR, LINE Chatbot, WhatsApp &amp; Facebook API, Gemini / Groq
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">Web &amp; Backend</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                React, Next.js 16, Express.js, Laravel Framework, Python, Go (Chi), Astro, Vue 3, TypeScript, HTML, C++, C#, Java
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">Data &amp; Infrastructure</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                MySQL, PostgreSQL, Supabase, Docker, Linux, Caddy, Railway, RapidMiner, REST API Integration
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">IoT &amp; Connected Systems</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                MQTT, Node-RED, Arduino, Wokwi, Unity, IoT Prototyping &amp; Sensor-to-Cloud Automation
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="border-t border-cyan-950/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            Background
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Education
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <span className="font-mono text-[11px] text-cyan-400">2021 – 2025</span>
              <h3 className="mt-1 text-base font-semibold text-cyan-50">
                Sripatum University
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Faculty of Information Technology
              </p>
              <p className="mt-2 font-mono text-[11px] text-slate-400">
                GPA: 2.71
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <span className="font-mono text-[11px] text-cyan-400">2018 – 2021</span>
              <h3 className="mt-1 text-base font-semibold text-cyan-50">
                Charansanitwong College
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Computer Graphics Department
              </p>
              <p className="mt-2 font-mono text-[11px] text-slate-400">
                GPA: 3.16
              </p>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer
          id="contact"
          className="flex flex-col items-start justify-between gap-4 border-t border-cyan-950/80 pt-10 pb-6 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-50">Contact</h2>
            <p className="mt-1 text-xs text-slate-400">
              Open for software engineering, AI tooling, and workflow automation projects.
            </p>
          </div>

          <ContactActions />
        </footer>
      </div>
    </div>
  );
}

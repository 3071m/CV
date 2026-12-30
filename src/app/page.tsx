import PortfolioClient from "@/components/PortfolioClient";
import { N8N_LIBRARY, STATS } from "@/data/projects";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030b14] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.18),rgba(14,116,144,0.08)_45%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-5xl px-6 py-10 sm:py-16">
        {/* Header / Nav */}
        <header className="flex items-center justify-between border-b border-cyan-950/80 pb-6">
          <a href="#" className="font-mono text-sm font-semibold tracking-tight text-cyan-100">
            dev.portfolio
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
            <a href="#contact" className="transition hover:text-cyan-300">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-3 py-1 text-xs text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Full-Stack Developer &amp; Automation Builder
          </div>

          <h1 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
            Building production websites, CRM platforms, AI tools, and automation pipelines.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            A curated showcase of full-stack web applications built with Next.js, Go, and Python,
            paired with AI integrations and n8n workflow automation designed to eliminate manual work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-[#030b14] transition hover:bg-cyan-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
            >
              Get in Touch
            </a>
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

        {/* Filterable Projects */}
        <PortfolioClient />

        {/* Full n8n Workflow Library (33 Workflows) */}
        <section id="workflows" className="border-t border-cyan-950/80 py-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
              n8n Automation Catalog
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
              All 33 n8n Workflow Projects
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {N8N_LIBRARY.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2 border-b border-cyan-950/80 pb-3">
                  <h3 className="text-sm font-semibold text-cyan-50">
                    {group.category}
                  </h3>
                  <span className="rounded-full border border-cyan-500/20 bg-cyan-950/60 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                    {group.count}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Overview */}
        <section id="stack" className="border-t border-cyan-950/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Core Tech Stack
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">Frontend &amp; Web</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Next.js 16, React 19, Astro, Vue 3, TypeScript, Tailwind CSS 4, Three.js, Keystatic CMS
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">Backend &amp; Data</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Go (Chi), Node.js, Express, Python, PostgreSQL, Supabase, Docker, Railway, Caddy
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5">
              <h3 className="text-sm font-semibold text-cyan-50">AI &amp; Automation</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                n8n Workflows, Gemini API, Groq AI, LINE / WhatsApp / Facebook API, Playwright Audit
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

          <div className="flex flex-wrap gap-3 text-xs">
            <a
              href="https://github.com/3071m"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-4 py-2 text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="mailto:hello@example.com"
              className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-4 py-2 text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

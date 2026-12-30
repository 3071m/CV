import PortfolioClient from "@/components/PortfolioClient";
import { N8N_LIBRARY, STATS } from "@/data/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-16">
        {/* Header / Nav */}
        <header className="flex items-center justify-between border-b border-zinc-800/80 pb-6">
          <a href="#" className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
            dev.portfolio
          </a>
          <nav className="flex items-center gap-5 text-xs text-zinc-400">
            <a href="#projects" className="transition hover:text-zinc-100">
              Projects
            </a>
            <a href="#workflows" className="transition hover:text-zinc-100">
              Workflows
            </a>
            <a href="#stack" className="transition hover:text-zinc-100">
              Stack
            </a>
            <a href="#contact" className="transition hover:text-zinc-100">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Full-Stack Developer &amp; Automation Builder
          </div>

          <h1 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Building production websites, CRM platforms, AI tools, and automation pipelines.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            A curated showcase of full-stack web applications built with Next.js, Go, and Python,
            paired with AI integrations and n8n workflow automation designed to eliminate manual work.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 border-y border-zinc-800/80 py-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Filterable Projects */}
        <PortfolioClient />

        {/* Full n8n Workflow Library (33 Workflows) */}
        <section id="workflows" className="border-t border-zinc-800/80 py-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              n8n Automation Catalog
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
              All 33 n8n Workflow Projects
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {N8N_LIBRARY.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {group.category}
                  </h3>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {group.count}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Overview */}
        <section id="stack" className="border-t border-zinc-800/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
            Core Tech Stack
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <h3 className="text-sm font-semibold text-zinc-100">Frontend &amp; Web</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Next.js 16, React 19, Astro, Vue 3, TypeScript, Tailwind CSS 4, Three.js, Keystatic CMS
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <h3 className="text-sm font-semibold text-zinc-100">Backend &amp; Data</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Go (Chi), Node.js, Express, Python, PostgreSQL, Supabase, Docker, Railway, Caddy
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <h3 className="text-sm font-semibold text-zinc-100">AI &amp; Automation</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                n8n Workflows, Gemini API, Groq AI, LINE / WhatsApp / Facebook API, Playwright Audit
              </p>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer
          id="contact"
          className="flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-10 pb-6 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="text-lg font-semibold text-white">Contact</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Open for software engineering, AI tooling, and workflow automation projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <a
              href="https://github.com/3071m"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-zinc-800 px-4 py-2 text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="mailto:hello@example.com"
              className="rounded-full border border-zinc-800 px-4 py-2 text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

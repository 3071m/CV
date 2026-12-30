"use client";

import ContactActions from "@/components/ContactActions";
import { LanguageToggle, useLanguage } from "@/components/LanguageContext";
import PortfolioClient from "@/components/PortfolioClient";
import WorkflowCatalogClient from "@/components/WorkflowCatalogClient";
import { UI_TEXT } from "@/data/i18n";

export default function HomeClient() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030b14] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.2),rgba(14,116,144,0.08)_45%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-5xl px-6 py-10 sm:py-14">
        {/* Header / Nav */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-950/80 pb-6">
          <a href="#" className="font-mono text-sm font-semibold tracking-tight text-cyan-100">
            nonpong.dev
          </a>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <nav className="flex items-center gap-4 text-xs text-slate-400 sm:gap-5">
              <a href="#projects" className="transition hover:text-cyan-300">
                {t.nav.projects}
              </a>
              <a href="#workflows" className="transition hover:text-cyan-300">
                {t.nav.workflows}
              </a>
              <a href="#stack" className="transition hover:text-cyan-300">
                {t.nav.stack}
              </a>
              <a href="#education" className="hidden transition hover:text-cyan-300 sm:inline">
                {t.nav.education}
              </a>
              <a href="#contact" className="transition hover:text-cyan-300">
                {t.nav.contact}
              </a>
            </nav>
            <LanguageToggle />
          </div>
        </header>

        {/* Hero with Above-the-Fold System Snapshot */}
        <section className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-3 py-1 text-xs text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {t.hero.badge}
            </div>

            <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
              {t.hero.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-cyan-300 sm:text-xl">
              {t.hero.tagline}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {t.hero.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-medium text-[#030b14] transition hover:bg-cyan-300"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#workflows"
                className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Visual Proof Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-cyan-500/25 bg-[#061526]/80 p-5 font-mono text-xs shadow-[0_0_50px_-20px_rgba(34,211,238,0.35)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-cyan-950/80 pb-3 text-[11px] text-slate-400">
                <span>{t.hero.overviewTitle}</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {t.hero.overviewLive}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {t.hero.overviewRows.map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between rounded-lg border border-cyan-950/80 bg-[#04101f]/80 px-3 py-2"
                  >
                    <span className="text-slate-400">{row.k}</span>
                    <span
                      className={
                        row.accent === "emerald" ? "text-emerald-300" : "text-cyan-200"
                      }
                    >
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 border-y border-cyan-950/80 py-8 sm:grid-cols-4">
          {t.stats.map((stat) => (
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

        {/* Searchable Accordion + Flow Modal for 33 n8n Workflows */}
        <WorkflowCatalogClient />

        {/* Tech Stack Overview */}
        <section id="stack" className="border-t border-cyan-950/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            {t.stack.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            {t.stack.title}
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.stack.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5"
              >
                <h3 className="text-sm font-semibold text-cyan-50">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {card.items}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="border-t border-cyan-950/80 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            {t.education.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            {t.education.title}
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {t.education.items.map((edu) => (
              <div
                key={edu.school}
                className="rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-5"
              >
                <span className="font-mono text-[11px] text-cyan-400">{edu.period}</span>
                <h3 className="mt-1 text-base font-semibold text-cyan-50">
                  {edu.school}
                </h3>
                <p className="mt-1 text-xs text-slate-300">{edu.major}</p>
                <p className="mt-2 font-mono text-[11px] text-slate-400">{edu.gpa}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact / Footer */}
        <footer
          id="contact"
          className="flex flex-col items-start justify-between gap-4 border-t border-cyan-950/80 pt-10 pb-6 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-50">{t.contact.title}</h2>
            <p className="mt-1 text-xs text-slate-400">{t.contact.subtitle}</p>
          </div>

          <ContactActions />
        </footer>
      </div>
    </div>
  );
}

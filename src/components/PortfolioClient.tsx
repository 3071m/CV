"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { PROJECTS_TH, UI_TEXT } from "@/data/i18n";
import { CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/projects";

const STATUS_STYLES: Record<string, string> = {
  Production: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  Active: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  Internal: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  Blueprint: "border-slate-500/30 bg-slate-500/10 text-slate-300",
};

export default function PortfolioClient() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].projects;
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const localize = (p: ProjectItem) => {
    if (lang === "th" && PROJECTS_TH[p.id]) {
      return { ...p, ...PROJECTS_TH[p.id] };
    }
    return p;
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const filtered =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <section id="projects" className="py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            {t.title}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {t.hint}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActive(cat.key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "border-cyan-300 bg-cyan-400 text-[#030b14]"
                    : "border-cyan-900/70 bg-[#061526]/60 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-100"
                }`}
              >
                {t.categories[cat.key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-6">
        {filtered.map((rawProject, index) => {
          const project = localize(rawProject);
          const isFeatured = active === "all" && project.featured;
          const spanClass = isFeatured
            ? "md:col-span-3 md:min-h-[240px]"
            : active === "all" && index >= 2 && index <= 4
              ? "md:col-span-2"
              : "md:col-span-3";

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-[#081d33]/90 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.28)] ${
                isFeatured
                  ? "border-cyan-500/35 bg-gradient-to-br from-[#071c33]/90 via-[#061526]/80 to-[#04101f]/90"
                  : "border-cyan-900/50 bg-[#061526]/60"
              } ${spanClass}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-cyan-400/80">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_STYLES[project.status] ?? STATUS_STYLES.Blueprint
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3
                  className={`mt-3 font-semibold tracking-tight text-slate-50 transition group-hover:text-cyan-200 ${
                    isFeatured ? "text-xl" : "text-base"
                  }`}
                >
                  {project.title}
                </h3>

                <p className="mt-1 font-mono text-[11px] text-cyan-300/80">
                  {project.impact}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-cyan-950/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, isFeatured ? 4 : 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-cyan-900/50 bg-[#0a233d]/80 px-2 py-0.5 font-mono text-[10px] text-cyan-100/90"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > (isFeatured ? 4 : 3) && (
                    <span className="rounded-md border border-cyan-900/40 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                      +{project.stack.length - (isFeatured ? 4 : 3)}
                    </span>
                  )}
                </div>
                <span className="shrink-0 text-xs font-medium text-cyan-400 transition group-hover:translate-x-0.5">
                  {t.details}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02070e]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-500/35 bg-[#061526] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 cursor-pointer rounded-full border border-cyan-900/70 px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              ✕
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-cyan-400/85">
                {selected.categoryLabel} · {selected.year}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                  STATUS_STYLES[selected.status] ?? STATUS_STYLES.Blueprint
                }`}
              >
                {selected.status}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-slate-50"
            >
              {localize(selected).title}
            </h3>
            <p className="mt-1 font-mono text-xs text-cyan-300">
              {localize(selected).subtitle} — {localize(selected).impact}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {localize(selected).description}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-cyan-950/80 bg-[#04101f]/80 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-rose-300/90">
                  {t.problem}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  {localize(selected).problem}
                </p>
              </div>
              <div className="rounded-xl border border-cyan-950/80 bg-[#04101f]/80 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  {t.solution}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  {localize(selected).solution}
                </p>
              </div>
              <div className="rounded-xl border border-cyan-950/80 bg-[#04101f]/80 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  {t.outcome}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  {localize(selected).outcome}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
                {t.highlights}
              </h4>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-cyan-950/80 pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
                {t.stack}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-cyan-900/60 bg-[#0a233d] px-2.5 py-1 font-mono text-[11px] text-cyan-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

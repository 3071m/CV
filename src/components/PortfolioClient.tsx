"use client";

import { useState } from "react";
import { CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";

const STATUS_STYLES: Record<string, string> = {
  Production: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  Active: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  Internal: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  Blueprint: "border-slate-500/30 bg-slate-500/10 text-slate-300",
};

export default function PortfolioClient() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");

  const filtered =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <section id="projects" className="py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActive(cat.key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "border-cyan-300 bg-cyan-400 text-[#030b14]"
                    : "border-cyan-900/70 bg-[#061526]/60 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-100"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-2xl border border-cyan-900/50 bg-[#061526]/60 p-6 backdrop-blur-sm transition hover:border-cyan-500/40 hover:bg-[#081d33]/80"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-medium text-cyan-400/75">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-50 group-hover:text-cyan-100">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400">{project.subtitle}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    STATUS_STYLES[project.status] ?? STATUS_STYLES.Blueprint
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-cyan-950/80 pt-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-cyan-900/50 bg-[#0a233d]/80 px-2 py-1 font-mono text-[11px] text-cyan-100/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

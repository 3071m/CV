"use client";

import { useState } from "react";
import { CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";

const STATUS_STYLES: Record<string, string> = {
  Production: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Active: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  Internal: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Blueprint: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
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
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Selected Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
            ผลงานที่พัฒนาจริง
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
                    ? "border-zinc-200 bg-zinc-100 text-zinc-950"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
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
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-medium text-zinc-500">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{project.subtitle}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    STATUS_STYLES[project.status] ?? STATUS_STYLES.Blueprint
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {project.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-zinc-400">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-zinc-800/80 px-2 py-1 font-mono text-[11px] text-zinc-300"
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

"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { UI_TEXT, WORKFLOW_CATEGORY_TH } from "@/data/i18n";
import { N8N_LIBRARY, type WorkflowBlueprint } from "@/data/projects";

interface SelectedWorkflow extends WorkflowBlueprint {
  category: string;
}

export default function WorkflowCatalogClient() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].workflows;
  const [openCategory, setOpenCategory] = useState<string>(N8N_LIBRARY[0].category);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<SelectedWorkflow | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const q = query.trim().toLowerCase();

  const filteredGroups = N8N_LIBRARY.map((group) => ({
    ...group,
    items: q
      ? group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q) ||
            item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
            item.steps.some((step) => step.toLowerCase().includes(q)) ||
            group.category.toLowerCase().includes(q)
        )
      : group.items,
  })).filter((group) => group.items.length > 0);

  return (
    <section id="workflows" className="border-t border-cyan-950/80 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full rounded-full border border-cyan-900/70 bg-[#061526]/70 px-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none sm:w-64"
        />
      </div>

      <div className="mt-8 space-y-3">
        {filteredGroups.map((group) => {
          const isOpen = q.length > 0 || openCategory === group.category;
          return (
            <div
              key={group.category}
              className="overflow-hidden rounded-2xl border border-cyan-900/50 bg-[#061526]/60 backdrop-blur-sm transition hover:border-cyan-500/35"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenCategory(isOpen && q.length === 0 ? "" : group.category)
                }
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-cyan-50">
                      {group.category}
                    </span>
                    <span className="rounded-full border border-cyan-500/20 bg-cyan-950/60 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                      {group.items.length}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {lang === "th"
                      ? WORKFLOW_CATEGORY_TH[group.category] ?? group.description
                      : group.description}
                  </p>
                </div>
                <span className="shrink-0 text-sm text-cyan-400">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-cyan-950/80 px-5 py-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setSelected({ ...item, category: group.category })
                        }
                        className="group flex cursor-pointer flex-col justify-between rounded-xl border border-cyan-950/80 bg-[#04101f]/75 p-3.5 text-left transition hover:border-cyan-400/50 hover:bg-[#081d33]/80"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                              <h4 className="text-xs font-semibold text-slate-100 transition group-hover:text-cyan-200">
                                {item.name}
                              </h4>
                            </div>
                            <span className="shrink-0 text-[10px] font-medium text-cyan-400/80 opacity-80 transition group-hover:translate-x-0.5 group-hover:opacity-100">
                              {t.flowBtn}
                            </span>
                          </div>
                          <p className="mt-1.5 pl-3.5 text-[11px] leading-relaxed text-slate-400">
                            {item.detail}
                          </p>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1 pl-3.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-cyan-900/60 bg-[#081d33]/80 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredGroups.length === 0 && (
          <p className="py-6 text-center text-xs text-slate-500">
            {t.emptyPrefix} &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>

      {/* Step-by-step Workflow Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02070e]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="workflow-modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-cyan-500/35 bg-[#061526] p-6 shadow-2xl sm:p-7"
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

            <span className="text-[11px] font-medium uppercase tracking-wider text-cyan-400/85">
              {selected.category} · {t.modalLabel}
            </span>

            <h3
              id="workflow-modal-title"
              className="mt-2 pr-8 text-xl font-semibold tracking-tight text-slate-50"
            >
              {selected.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {selected.detail}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
                {t.stepsTitle}
              </h4>
              <ol className="mt-3 space-y-2.5">
                {selected.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-cyan-950/80 bg-[#04101f]/80 px-3.5 py-2.5 text-xs text-slate-200"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-950/80 font-mono text-[10px] font-semibold text-cyan-300">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-cyan-950/80 pt-4">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-cyan-900/60 bg-[#0a233d] px-2.5 py-1 font-mono text-[11px] text-cyan-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

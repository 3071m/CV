"use client";

import { useState } from "react";
import { N8N_LIBRARY } from "@/data/projects";

export default function WorkflowCatalogClient() {
  const [openCategory, setOpenCategory] = useState<string>(N8N_LIBRARY[0].category);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredGroups = N8N_LIBRARY.map((group) => ({
    ...group,
    items: q
      ? group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q) ||
            item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
            group.category.toLowerCase().includes(q)
        )
      : group.items,
  })).filter((group) => group.items.length > 0);

  return (
    <section id="workflows" className="border-t border-cyan-950/80 py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-400/80">
            n8n Automation Catalog
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            33 Audited Workflow Blueprints
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Expand any domain or search by tool, platform, or use case.
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workflows or tools..."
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
                    {group.description}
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
                      <div
                        key={item.name}
                        className="flex flex-col justify-between rounded-xl border border-cyan-950/80 bg-[#04101f]/75 p-3.5"
                      >
                        <div>
                          <div className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                            <h4 className="text-xs font-semibold text-slate-100">
                              {item.name}
                            </h4>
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
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredGroups.length === 0 && (
          <p className="py-6 text-center text-xs text-slate-500">
            No workflows match &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>
    </section>
  );
}

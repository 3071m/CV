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
            item.toLowerCase().includes(q) ||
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
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workflows..."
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
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-cyan-50">
                    {group.category}
                  </span>
                  <span className="rounded-full border border-cyan-500/20 bg-cyan-950/60 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                    {group.items.length}
                  </span>
                </div>
                <span className="text-xs text-cyan-400">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-cyan-950/80 px-5 py-4">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-lg border border-cyan-950/70 bg-[#04101f]/70 px-3 py-2 text-xs text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                        <span>{item}</span>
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

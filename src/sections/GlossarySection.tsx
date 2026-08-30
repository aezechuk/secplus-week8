import { useState, useMemo } from "react";
import { Search, BookOpen } from "lucide-react";
import { GLOSSARY, GLOSSARY_FILTERS } from "../data/glossary";
import type { GlossaryTerm } from "../types";

export default function GlossarySection() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<GlossaryTerm["category"] | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((t) => {
      const matchesFilter = filter === "all" || t.category === filter;
      const matchesQuery = q === "" || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, filter]);

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:py-12">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-accent/40 bg-accent/5 text-accent font-mono text-xs tracking-wide uppercase mb-4">
        <BookOpen size={12} /> Glossary
      </span>
      <h1 className="text-2xl sm:text-3xl font-serif text-text-main mb-6">Domain 5 Glossary</h1>

      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms..."
          className="w-full bg-panel border border-border rounded-lg pl-9 pr-3 py-2.5 text-sm text-text-main placeholder:text-text-muted outline-none focus:border-accent"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {GLOSSARY_FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono uppercase tracking-wide transition-colors ${
              filter === f.key ? "border-accent bg-accent/10 text-accent" : "border-border text-text-muted hover:border-text-muted"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="font-mono text-xs text-text-muted mb-3">{filtered.length} term{filtered.length === 1 ? "" : "s"}</p>

      <div className="space-y-2">
        {filtered.map((t) => (
          <div key={t.term} className="rounded-lg border border-border bg-panel/50 px-4 py-3">
            <p className="font-semibold text-text-main text-sm">{t.term}</p>
            <p className="text-sm text-text-muted mt-0.5 leading-relaxed">{t.definition}</p>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-sm text-text-muted italic">No terms match that search.</p>}
      </div>
    </div>
  );
}

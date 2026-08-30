import { useState } from "react";
import { Menu, X, CheckCircle2, Maximize, Minimize, Home } from "lucide-react";
import { BIG_QUESTIONS } from "../data/bigQuestions";
import { CONTENT_SECTIONS } from "./SectionRegistry";

export default function TopNav({
  route,
  navigate,
  completed,
  fullscreen,
  onToggleFullscreen,
}: {
  route: string;
  navigate: (id: string) => void;
  completed: Set<string>;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalActivities = CONTENT_SECTIONS.length + 2; // + capstone + lightning round
  const doneCount = completed.size;

  const go = (id: string) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="sticky top-0 z-30 bg-bg/90 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <button onClick={() => go("welcome")} className="flex items-center gap-2 text-text-main hover:text-accent transition-colors">
            <Home size={16} />
            <span className="font-mono text-xs uppercase tracking-wide hidden sm:inline">Domain 5</span>
          </button>

          <div className="flex-1 max-w-xs mx-3">
            <div className="h-1.5 rounded-full bg-border overflow-hidden">
              <div className="h-full bg-accent transition-all" style={{ width: `${Math.min(100, (doneCount / totalActivities) * 100)}%` }} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={onToggleFullscreen} className="text-text-muted hover:text-accent transition-colors" aria-label="Toggle fullscreen">
              {fullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            </button>
            <button onClick={() => setMenuOpen(true)} className="text-text-muted hover:text-accent transition-colors" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="max-w-2xl mx-auto px-5 py-8">
            <div className="flex items-center justify-between mb-6">
              <p className="font-mono text-xs uppercase tracking-wide text-text-muted">Jump to</p>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="text-text-muted hover:text-accent">
                <X size={20} />
              </button>
            </div>

            {BIG_QUESTIONS.map((bq) => (
              <div key={bq.id} className="mb-6">
                <p className="font-mono text-xs text-accent mb-2">{bq.number} &middot; {bq.title}</p>
                <div className="space-y-1">
                  {bq.sectionIds.map((sid) => {
                    const info = CONTENT_SECTIONS.find((s) => s.id === sid);
                    if (!info) return null;
                    return (
                      <button
                        key={sid}
                        onClick={() => go(sid)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors ${
                          route === sid ? "bg-accent/10 text-accent" : "text-text-main hover:bg-panel/60"
                        }`}
                      >
                        {info.title}
                        {completed.has(sid) && <CheckCircle2 size={14} className="text-correct shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="border-t border-border pt-4 mt-6 space-y-1">
              {[
                { id: "capstone", label: "Capstone: Security Manager for a Day" },
                { id: "lightning-round", label: "Lightning Round" },
                { id: "glossary", label: "Glossary" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors ${
                    route === item.id ? "bg-accent/10 text-accent" : "text-text-main hover:bg-panel/60"
                  }`}
                >
                  {item.label}
                  {completed.has(item.id) && <CheckCircle2 size={14} className="text-correct shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

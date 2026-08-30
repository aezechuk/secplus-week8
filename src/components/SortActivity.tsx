import { useState, useEffect } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { SortActivityData } from "../types";

interface Props {
  data: SortActivityData;
  onComplete?: () => void;
}

interface Assignment {
  chosen: string;
  correct: boolean;
}

export default function SortActivity({ data, onComplete }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, Assignment>>({});

  useEffect(() => {
    if (Object.keys(assignments).length === data.items.length) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignments]);

  const assign = (itemId: string, category: string) => {
    const item = data.items.find((i) => i.id === itemId);
    if (!item) return;
    setAssignments((prev) => ({ ...prev, [itemId]: { chosen: category, correct: category === item.answer } }));
    setSelectedId(null);
  };

  const doneCount = Object.keys(assignments).length;
  const correctCount = Object.values(assignments).filter((a) => a.correct).length;

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <p className="text-sm text-text-muted mb-4">Tap an item, then tap the category it belongs to.</p>
      <div className="space-y-2 mb-4">
        {data.items.map((item) => {
          const result = assignments[item.id];
          const isSelected = selectedId === item.id;
          return (
            <div key={item.id}>
              <button
                onClick={() => !result && setSelectedId(isSelected ? null : item.id)}
                disabled={!!result}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                  result
                    ? result.correct
                      ? "border-correct/60 bg-correct/10 text-emerald-100"
                      : "border-wrong/60 bg-wrong/10 text-rose-100"
                    : isSelected
                    ? "border-accent/60 bg-accent/10 text-text-main"
                    : "border-border hover:border-text-muted text-text-main"
                }`}
              >
                <span>{item.label}</span>
                {result && (
                  <span className="shrink-0 flex items-center gap-1.5 font-mono text-xs text-text-muted">
                    {result.correct ? (
                      <CheckCircle2 size={14} className="text-correct" />
                    ) : (
                      <XCircle size={14} className="text-wrong" />
                    )}
                    {result.correct ? result.chosen : `${result.chosen} \u2192 ${item.answer}`}
                  </span>
                )}
              </button>
              {result && item.note && (
                <p className={`text-xs mt-1.5 ml-1 leading-relaxed ${result.correct ? "text-emerald-200/70" : "text-text-muted"}`}>
                  {item.note}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {selectedId && (
        <div className="mb-4 p-4 rounded-lg border border-accent/30 bg-accent/5">
          <p className="font-mono text-xs uppercase tracking-wide text-accent mb-3">Assign to:</p>
          <div className="flex flex-wrap gap-2">
            {data.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => assign(selectedId, cat)}
                className="px-3 py-1.5 rounded-lg border border-border bg-bg/60 text-text-main text-sm hover:border-accent/60 hover:text-accent transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {doneCount === data.items.length && (
        <p className="font-mono text-sm text-text-main">
          {correctCount}/{data.items.length} correct
        </p>
      )}
    </div>
  );
}

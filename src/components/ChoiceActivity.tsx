import { useState, useEffect } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { ChoiceItem } from "../types";

function SingleChoiceCard({ item, index, onFirstAnswer }: { item: ChoiceItem; index: number; onFirstAnswer?: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correctIndex = item.options.findIndex((o) => o.correct);
  const isCorrect = picked === correctIndex;

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    onFirstAnswer?.();
  };

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <div className="flex items-start gap-3 mb-4">
        <span className="shrink-0 mt-0.5 font-mono text-xs text-text-muted">Q{index + 1}</span>
        <p className="text-text-main leading-relaxed">{item.prompt}</p>
      </div>
      <div className="space-y-2 ml-7">
        {item.options.map((opt, i) => {
          let style = "border-border hover:border-text-muted text-text-main";
          if (answered && i === correctIndex) style = "border-correct/60 bg-correct/10 text-emerald-100";
          else if (answered && i === picked) style = "border-wrong/60 bg-wrong/10 text-rose-100";
          else if (answered) style = "border-border/50 text-text-muted";
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => pick(i)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border font-medium text-sm transition-colors flex items-center justify-between gap-3 ${style}`}
            >
              <span>{opt.text}</span>
              {answered && i === correctIndex && <CheckCircle2 size={16} className="shrink-0 text-correct" />}
              {answered && i === picked && i !== correctIndex && <XCircle size={16} className="shrink-0 text-wrong" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div
          className={`mt-4 ml-7 rounded-lg border px-4 py-3 text-sm leading-relaxed ${
            isCorrect ? "border-correct/30 bg-correct/5 text-emerald-100" : "border-border bg-bg/40 text-text-muted"
          }`}
        >
          <span className={`font-mono text-xs uppercase tracking-wide mr-2 ${isCorrect ? "text-correct" : "text-warn"}`}>
            {isCorrect ? "Correct" : "Not quite"}
          </span>
          {item.options[picked!].explanation ?? item.explanation}
        </div>
      )}
    </div>
  );
}

export default function ChoiceActivity({ items, onComplete }: { items: ChoiceItem[]; onComplete?: () => void }) {
  const [answeredCount, setAnsweredCount] = useState(0);

  useEffect(() => {
    if (answeredCount === items.length && items.length > 0) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeredCount]);

  return (
    <div className="space-y-5">
      {items.map((item, i) => (
        <SingleChoiceCard
          key={item.id}
          item={item}
          index={i}
          onFirstAnswer={() => setAnsweredCount((prev) => prev + 1)}
        />
      ))}
    </div>
  );
}

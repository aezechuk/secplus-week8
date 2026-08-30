import { useState, useEffect } from "react";
import type { TrainingBuilderOption } from "../data/awareness";

interface Question {
  id: string;
  question: string;
  options: TrainingBuilderOption[];
}

export default function TrainingBuilder({ questions, onComplete }: { questions: Question[]; onComplete?: () => void }) {
  const [choices, setChoices] = useState<Record<string, string>>({});

  useEffect(() => {
    if (Object.keys(choices).length === questions.length) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choices]);

  const choose = (qid: string, key: string) => {
    setChoices((prev) => ({ ...prev, [qid]: key }));
  };

  const allDone = Object.keys(choices).length === questions.length;

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id}>
            <p className="text-sm font-medium text-text-main mb-2.5">{q.question}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt) => {
                const isChosen = choices[q.id] === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => choose(q.id, opt.key)}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                      isChosen ? "border-accent bg-accent/10 text-accent" : "border-border text-text-main hover:border-text-muted"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {allDone && (
        <div className="mt-6 rounded-lg border border-accent/30 bg-accent/5 p-4">
          <p className="font-mono text-xs uppercase tracking-wide text-accent mb-2">Your training program</p>
          <ul className="text-sm text-text-main space-y-1">
            {questions.map((q) => {
              const chosenKey = choices[q.id];
              const opt = q.options.find((o) => o.key === chosenKey);
              return (
                <li key={q.id}>
                  <span className="text-text-muted">{q.question.replace(/\?$/, "")}:</span> {opt?.label}
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-text-muted mt-3">
            There's no single correct build here — compare your program with a classmate's and discuss the tradeoffs.
          </p>
        </div>
      )}
    </div>
  );
}

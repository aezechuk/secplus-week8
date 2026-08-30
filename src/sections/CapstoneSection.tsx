import { useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import { CAPSTONE_INTRO, CAPSTONE_FACTS, CAPSTONE_CATEGORIES } from "../data/capstone";

export default function CapstoneSection({ onComplete }: { onComplete?: () => void }) {
  const [choices, setChoices] = useState<Record<string, number>>({});

  useEffect(() => {
    if (Object.keys(choices).length === CAPSTONE_CATEGORIES.length) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choices]);

  const choose = (categoryId: string, optionIndex: number) => {
    setChoices((prev) => ({ ...prev, [categoryId]: optionIndex }));
  };

  const allDone = Object.keys(choices).length === CAPSTONE_CATEGORIES.length;
  const totalPoints = CAPSTONE_CATEGORIES.reduce((sum, cat) => {
    const idx = choices[cat.id];
    if (idx === undefined) return sum;
    return sum + cat.options[idx].points;
  }, 0);
  const maxPoints = CAPSTONE_CATEGORIES.length * 3;

  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:py-12">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-accent/40 bg-accent/5 text-accent font-mono text-xs tracking-wide uppercase mb-4">
        Final capstone
      </span>
      <h1 className="text-2xl sm:text-3xl font-serif text-text-main mb-4">Security Manager for a Day</h1>
      <p className="text-sm text-text-main leading-relaxed mb-3">{CAPSTONE_INTRO}</p>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-8 text-sm text-text-muted list-disc list-inside">
        {CAPSTONE_FACTS.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="space-y-6">
        {CAPSTONE_CATEGORIES.map((cat) => {
          const chosenIdx = choices[cat.id];
          return (
            <div key={cat.id} className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
              <h2 className="font-serif text-lg text-text-main mb-2">{cat.title}</h2>
              <ul className="text-xs text-text-muted mb-4 space-y-0.5">
                {cat.prompts.map((p) => (
                  <li key={p}>&bull; {p}</li>
                ))}
              </ul>
              <div className="space-y-2">
                {cat.options.map((opt, i) => {
                  const isChosen = chosenIdx === i;
                  const answered = chosenIdx !== undefined;
                  let style = "border-border hover:border-text-muted text-text-main";
                  if (isChosen) style = opt.points >= 3 ? "border-correct/60 bg-correct/10 text-emerald-100" : opt.points >= 1 ? "border-warn/60 bg-warn/10 text-amber-100" : "border-wrong/60 bg-wrong/10 text-rose-100";
                  else if (answered) style = "border-border/40 text-text-muted";
                  return (
                    <button
                      key={i}
                      disabled={answered}
                      onClick={() => choose(cat.id, i)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors ${style}`}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>
              {chosenIdx !== undefined && (
                <p className="mt-3 text-sm text-text-muted leading-relaxed rounded-lg bg-bg/40 border border-border px-4 py-3">
                  {cat.options[chosenIdx].feedback}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {allDone && (
        <div className="mt-8 rounded-xl border border-accent/40 bg-accent/5 p-6 text-center">
          <ShieldCheck size={28} className="mx-auto mb-2 text-accent" />
          <p className="font-mono text-sm text-text-muted uppercase tracking-wide">Capstone complete</p>
          <p className="text-2xl font-serif text-text-main mt-1">
            {totalPoints}/{maxPoints} points
          </p>
          <p className="text-sm text-text-muted mt-2 max-w-md mx-auto">
            There's rarely one perfect answer here — what matters is whether your reasoning across all six areas holds up. Discuss the categories where you didn't score full points.
          </p>
        </div>
      )}
    </div>
  );
}

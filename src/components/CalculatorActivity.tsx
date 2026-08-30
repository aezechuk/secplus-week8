import { useState, useEffect } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { CalculatorScenario } from "../types";

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function CalcCard({ scenario, index, onFirstAnswer }: { scenario: CalculatorScenario; index: number; onFirstAnswer?: () => void }) {
  const [aroInput, setAroInput] = useState("");
  const [checked, setChecked] = useState(false);
  const ale = scenario.sle * scenario.aro;

  const check = () => {
    setChecked(true);
    onFirstAnswer?.();
  };

  const userAro = parseFloat(aroInput);
  const aroCorrect = !isNaN(userAro) && Math.abs(userAro - scenario.aro) < 0.001;

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <div className="flex items-start gap-3 mb-4">
        <span className="shrink-0 mt-0.5 font-mono text-xs text-text-muted">#{index + 1}</span>
        <p className="text-text-main leading-relaxed">{scenario.prompt}</p>
      </div>
      <div className="ml-7 grid sm:grid-cols-3 gap-3 mb-4">
        <div className="rounded-lg border border-border bg-bg/40 px-3 py-2">
          <p className="font-mono text-[11px] text-text-muted uppercase tracking-wide">SLE (given)</p>
          <p className="text-text-main font-semibold">{money(scenario.sle)}</p>
        </div>
        <div className="rounded-lg border border-border bg-bg/40 px-3 py-2">
          <p className="font-mono text-[11px] text-text-muted uppercase tracking-wide">Your ARO</p>
          <input
            type="number"
            step="0.01"
            value={aroInput}
            onChange={(e) => setAroInput(e.target.value)}
            disabled={checked}
            placeholder="e.g. 0.2"
            className="w-full bg-transparent text-text-main font-semibold outline-none border-b border-border focus:border-accent"
          />
        </div>
        <div className="rounded-lg border border-border bg-bg/40 px-3 py-2">
          <p className="font-mono text-[11px] text-text-muted uppercase tracking-wide">ALE = SLE \u00d7 ARO</p>
          <p className="text-text-main font-semibold">{checked ? money(ale) : "?"}</p>
        </div>
      </div>
      {!checked ? (
        <button
          onClick={check}
          disabled={aroInput === ""}
          className="ml-7 px-4 py-2 rounded-lg bg-accent text-slate-950 font-semibold text-sm disabled:opacity-40"
        >
          Check my ARO
        </button>
      ) : (
        <div
          className={`ml-7 rounded-lg border px-4 py-3 text-sm leading-relaxed flex items-start gap-2 ${
            aroCorrect ? "border-correct/30 bg-correct/5 text-emerald-100" : "border-border bg-bg/40 text-text-muted"
          }`}
        >
          {aroCorrect ? <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-correct" /> : <XCircle size={16} className="shrink-0 mt-0.5 text-warn" />}
          <span>{scenario.explanation}</span>
        </div>
      )}
    </div>
  );
}

export default function CalculatorActivity({ scenarios, onComplete }: { scenarios: CalculatorScenario[]; onComplete?: () => void }) {
  const [doneCount, setDoneCount] = useState(0);

  useEffect(() => {
    if (doneCount === scenarios.length && scenarios.length > 0) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doneCount]);

  return (
    <div className="space-y-5">
      {scenarios.map((s, i) => (
        <CalcCard key={s.id} scenario={s} index={i} onFirstAnswer={() => setDoneCount((prev) => prev + 1)} />
      ))}
    </div>
  );
}

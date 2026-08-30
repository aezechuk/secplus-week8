import { useState } from "react";
import { Eye } from "lucide-react";
import type { RiskRegisterField } from "../types";

export default function RiskRegisterBuilder({
  scenario,
  fields,
  onComplete,
}: {
  scenario: string;
  fields: RiskRegisterField[];
  onComplete?: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);
  const filledCount = Object.values(values).filter((v) => v.trim().length > 0).length;

  const reveal = () => {
    setRevealed(true);
    onComplete?.();
  };

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <p className="text-sm text-text-main mb-5 leading-relaxed">
        <span className="font-mono text-xs uppercase tracking-wide text-accent mr-2">Scenario</span>
        {scenario}
      </p>
      <div className="space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block font-mono text-xs uppercase tracking-wide text-text-muted mb-1.5">{f.label}</label>
            <textarea
              value={values[f.key] ?? ""}
              onChange={(e) => setValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
              placeholder={f.placeholder}
              rows={2}
              disabled={revealed}
              className="w-full bg-bg/40 border border-border rounded-lg px-3 py-2 text-sm text-text-main placeholder:text-text-muted/60 outline-none focus:border-accent resize-none"
            />
            {revealed && (
              <p className="text-xs text-emerald-200/80 mt-1.5 leading-relaxed">
                <span className="text-correct font-mono uppercase text-[10px] mr-1.5">Sample answer</span>
                {f.sampleAnswer}
              </p>
            )}
          </div>
        ))}
      </div>
      {!revealed && (
        <button
          onClick={reveal}
          disabled={filledCount === 0}
          className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-slate-950 font-semibold text-sm disabled:opacity-40"
        >
          <Eye size={14} /> Compare to sample answers
        </button>
      )}
    </div>
  );
}

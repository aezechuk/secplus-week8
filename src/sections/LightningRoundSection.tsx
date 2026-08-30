import { useState, useEffect, useRef } from "react";
import { Zap, RotateCcw, CheckCircle2, XCircle } from "lucide-react";
import { LIGHTNING_ROUND } from "../data/lightningRound";

export default function LightningRoundSection({ onComplete }: { onComplete?: () => void }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerOn && !finished) {
      intervalRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => {
        if (intervalRef.current) window.clearInterval(intervalRef.current);
      };
    }
  }, [timerOn, finished]);

  const q = LIGHTNING_ROUND[index];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (index === LIGHTNING_ROUND.length - 1) {
      setFinished(true);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      onComplete?.();
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
    setSeconds(0);
  };

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-16 text-center">
        <Zap size={32} className="mx-auto mb-3 text-accent" />
        <p className="font-mono text-xs uppercase tracking-wide text-text-muted">Lightning round complete</p>
        <p className="text-3xl font-serif text-text-main mt-2">
          {score}/{LIGHTNING_ROUND.length}
        </p>
        {timerOn && <p className="text-sm text-text-muted mt-1 font-mono">{mins}:{secs.toString().padStart(2, "0")}</p>}
        <button
          onClick={restart}
          className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-text-main hover:border-accent text-sm"
        >
          <RotateCcw size={14} /> Run it again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-6">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-accent/40 bg-accent/5 text-accent font-mono text-xs tracking-wide uppercase">
          <Zap size={12} /> Lightning round &middot; {index + 1}/{LIGHTNING_ROUND.length}
        </span>
        <label className="flex items-center gap-2 text-xs text-text-muted font-mono">
          <input type="checkbox" checked={timerOn} onChange={(e) => setTimerOn(e.target.checked)} />
          timer {timerOn && `${mins}:${secs.toString().padStart(2, "0")}`}
        </label>
      </div>

      <div className="flex gap-1 mb-6">
        {LIGHTNING_ROUND.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i < index ? "bg-accent" : i === index ? "bg-text-muted" : "bg-border"}`} />
        ))}
      </div>

      <p className="text-lg text-text-main font-medium mb-5">{q.prompt}</p>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let style = "border-border hover:border-text-muted text-text-main";
          if (picked !== null && i === q.correctIndex) style = "border-correct/60 bg-correct/10 text-emerald-100";
          else if (picked === i && i !== q.correctIndex) style = "border-wrong/60 bg-wrong/10 text-rose-100";
          else if (picked !== null) style = "border-border/40 text-text-muted";
          return (
            <button
              key={i}
              disabled={picked !== null}
              onClick={() => pick(i)}
              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between ${style}`}
            >
              {opt}
              {picked !== null && i === q.correctIndex && <CheckCircle2 size={16} className="text-correct" />}
              {picked === i && i !== q.correctIndex && <XCircle size={16} className="text-wrong" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-4 rounded-lg border border-border bg-bg/40 px-4 py-3 text-sm text-text-muted leading-relaxed">{q.explanation}</div>
      )}

      {picked !== null && (
        <button onClick={next} className="mt-5 px-4 py-2 rounded-lg bg-accent text-slate-950 font-semibold text-sm">
          {index === LIGHTNING_ROUND.length - 1 ? "Finish" : "Next"}
        </button>
      )}

      <p className="font-mono text-xs text-text-muted mt-8">Score so far: {score}/{index + (picked !== null ? 1 : 0)}</p>
    </div>
  );
}

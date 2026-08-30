import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SectionShell({
  bigQuestionLabel,
  title,
  activityLabel,
  children,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
}: {
  bigQuestionLabel: string;
  title: string;
  activityLabel: string;
  children: ReactNode;
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
}) {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8 sm:py-12">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-accent/40 bg-accent/5 text-accent font-mono text-xs tracking-wide uppercase mb-4">
        {bigQuestionLabel}
      </span>
      <h1 className="text-2xl sm:text-3xl font-serif text-text-main mb-1">{title}</h1>
      <p className="font-mono text-xs uppercase tracking-wide text-text-muted mb-8">{activityLabel}</p>

      <div>{children}</div>

      <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
        {onPrev ? (
          <button onClick={onPrev} className="inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-accent transition-colors">
            <ChevronLeft size={14} /> {prevLabel ?? "Back"}
          </button>
        ) : <span />}
        {onNext ? (
          <button onClick={onNext} className="inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-accent transition-colors">
            {nextLabel ?? "Next"} <ChevronRight size={14} />
          </button>
        ) : <span />}
      </div>
    </div>
  );
}

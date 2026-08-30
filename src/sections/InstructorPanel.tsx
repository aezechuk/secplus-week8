import { X, RotateCcw, Trash2, ShieldCheck, Zap, Maximize, Minimize } from "lucide-react";
import { CONTENT_SECTIONS } from "./SectionRegistry";
import { SPEAKER_NOTES } from "../data/speakerNotes";

export default function InstructorPanel({
  open,
  onClose,
  route,
  navigate,
  onResetSection,
  onResetAll,
  fullscreen,
  onToggleFullscreen,
}: {
  open: boolean;
  onClose: () => void;
  route: string;
  navigate: (id: string) => void;
  onResetSection: () => void;
  onResetAll: () => void;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
}) {
  if (!open) return null;
  const note = SPEAKER_NOTES[route];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-panel border-t border-accent/40 shadow-2xl">
      <div className="max-w-5xl mx-auto px-5 py-4">
        <div className="flex items-center justify-between mb-3">
          <p className="font-mono text-xs uppercase tracking-wide text-accent">Instructor panel</p>
          <button onClick={onClose} className="text-text-muted hover:text-text-main" aria-label="Hide instructor controls">
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <button onClick={onResetSection} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-text-main hover:border-accent">
            <RotateCcw size={12} /> Reset this activity
          </button>
          <button onClick={onResetAll} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-wrong/40 text-xs text-rose-300 hover:border-wrong">
            <Trash2 size={12} /> Reset entire lesson
          </button>
          <button onClick={() => navigate("capstone")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-text-main hover:border-accent">
            <ShieldCheck size={12} /> Jump to capstone
          </button>
          <button onClick={() => navigate("lightning-round")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-text-main hover:border-accent">
            <Zap size={12} /> Jump to lightning round
          </button>
          <button onClick={onToggleFullscreen} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-text-main hover:border-accent">
            {fullscreen ? <Minimize size={12} /> : <Maximize size={12} />} Fullscreen
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3 max-h-24 overflow-y-auto">
          {CONTENT_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => navigate(s.id)}
              className={`px-2 py-1 rounded text-[11px] font-mono border ${route === s.id ? "border-accent text-accent" : "border-border text-text-muted hover:border-text-muted"}`}
            >
              {s.id}
            </button>
          ))}
        </div>

        {note && (
          <p className="text-xs text-text-muted italic border-t border-border pt-2">
            <span className="text-accent not-italic font-mono uppercase text-[10px] mr-1.5">Note</span>
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

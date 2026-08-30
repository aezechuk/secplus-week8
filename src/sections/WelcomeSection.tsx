import { Terminal, Zap, BookOpen, ShieldCheck } from "lucide-react";
import { BIG_QUESTIONS } from "../data/bigQuestions";

export default function WelcomeSection({ onStart, completedCount, total }: { onStart: (id: string) => void; completedCount: number; total: number }) {
  return (
    <div className="max-w-3xl mx-auto px-5 py-10 sm:py-16">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-lg border border-accent/40 bg-accent/5 flex items-center justify-center">
          <Terminal size={20} className="text-accent" />
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-accent">CompTIA Security+ &middot; SY0-701 &middot; Domain 5</span>
      </div>
      <h1 className="text-3xl sm:text-5xl font-serif text-text-main mb-3">Security Program<br />Management &amp; Oversight</h1>
      <p className="text-text-muted max-w-2xl mb-8 leading-relaxed">
        The final review session. Governance, risk, third-party management, compliance, audits, and security
        awareness — organized around six questions you should be able to answer cold by the end of today.
      </p>

      <div className="grid sm:grid-cols-3 gap-3 mb-10">
        <div className="rounded-lg border border-border bg-panel/40 px-4 py-3">
          <p className="font-mono text-2xl text-text-main">{completedCount}<span className="text-text-muted">/{total}</span></p>
          <p className="text-xs text-text-muted mt-0.5">activities done</p>
        </div>
        <div className="rounded-lg border border-border bg-panel/40 px-4 py-3">
          <p className="font-mono text-2xl text-text-main">6</p>
          <p className="text-xs text-text-muted mt-0.5">big questions</p>
        </div>
        <div className="rounded-lg border border-border bg-panel/40 px-4 py-3">
          <p className="font-mono text-2xl text-text-main">19</p>
          <p className="text-xs text-text-muted mt-0.5">interactive activities</p>
        </div>
      </div>

      <div className="space-y-3 mb-10">
        {BIG_QUESTIONS.map((bq) => (
          <button
            key={bq.id}
            onClick={() => onStart(bq.sectionIds[0])}
            className="w-full text-left rounded-xl border border-border bg-panel/40 hover:border-accent/50 hover:bg-panel/70 transition-colors p-4 flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-mono text-xs text-accent">{bq.number}</span>
              <p className="text-text-main font-semibold mt-0.5">{bq.question}</p>
            </div>
            <span className="font-mono text-xs text-text-muted shrink-0">{bq.sectionIds.length} activities</span>
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <button
          onClick={() => onStart("capstone")}
          className="rounded-xl border border-accent/40 bg-accent/5 hover:bg-accent/10 transition-colors p-4 flex items-center gap-3"
        >
          <ShieldCheck size={20} className="text-accent shrink-0" />
          <div className="text-left">
            <p className="text-text-main font-semibold text-sm">Capstone</p>
            <p className="text-xs text-text-muted">Security Manager for a Day</p>
          </div>
        </button>
        <button
          onClick={() => onStart("lightning-round")}
          className="rounded-xl border border-border bg-panel/40 hover:border-accent/50 transition-colors p-4 flex items-center gap-3"
        >
          <Zap size={20} className="text-accent shrink-0" />
          <div className="text-left">
            <p className="text-text-main font-semibold text-sm">Lightning Round</p>
            <p className="text-xs text-text-muted">15 fast review questions</p>
          </div>
        </button>
      </div>

      <button onClick={() => onStart("glossary")} className="mt-3 w-full rounded-xl border border-border bg-panel/40 hover:border-accent/50 transition-colors p-4 flex items-center gap-3">
        <BookOpen size={20} className="text-accent shrink-0" />
        <div className="text-left">
          <p className="text-text-main font-semibold text-sm">Glossary</p>
          <p className="text-xs text-text-muted">Searchable reference for every term</p>
        </div>
      </button>
    </div>
  );
}

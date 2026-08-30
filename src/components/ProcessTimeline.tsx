export default function ProcessTimeline({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className="rounded-lg border border-border bg-panel px-3 py-2 text-xs font-mono text-text-main">{step}</div>
          {i < steps.length - 1 && <span className="text-text-muted">&rarr;</span>}
        </div>
      ))}
    </div>
  );
}

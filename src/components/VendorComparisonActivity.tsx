import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { VendorProfile } from "../types";

const ROWS: { key: keyof VendorProfile; label: string }[] = [
  { key: "encryption", label: "Encryption" },
  { key: "auditReports", label: "Audit reports" },
  { key: "incidentNotification", label: "Incident notification" },
  { key: "subcontractors", label: "Subcontractors" },
  { key: "geography", label: "Geographic location" },
  { key: "accessLevel", label: "Access level" },
  { key: "availability", label: "Availability" },
  { key: "dataHandling", label: "Data handling" },
  { key: "rightToAudit", label: "Right-to-audit" },
  { key: "backups", label: "Backups" },
];

export default function VendorComparisonActivity({ vendors, onComplete }: { vendors: VendorProfile[]; onComplete?: () => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  const riskiest = vendors.find((v) => v.riskiest);

  const pick = (name: string) => {
    if (picked) return;
    setPicked(name);
    onComplete?.();
  };

  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <div className="overflow-x-auto -mx-2 px-2 mb-5">
        <table className="w-full text-xs border-collapse min-w-[640px]">
          <thead>
            <tr>
              <th className="text-left text-text-muted font-mono font-normal p-2 border-b border-border w-32"> </th>
              {vendors.map((v) => (
                <th key={v.name} className="text-left text-text-main font-semibold p-2 border-b border-border">
                  {v.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={String(row.key)}>
                <td className="p-2 border-b border-border/50 text-text-muted font-mono">{row.label}</td>
                {vendors.map((v) => (
                  <td key={v.name} className="p-2 border-b border-border/50 text-text-main align-top">
                    {String(v[row.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-text-main mb-3 font-medium">Which vendor presents the highest risk? Be ready to defend your answer.</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {vendors.map((v) => {
          const isPicked = picked === v.name;
          let style = "border-border hover:border-text-muted text-text-main";
          if (picked && v.riskiest) style = "border-correct/60 bg-correct/10 text-emerald-100";
          else if (isPicked && !v.riskiest) style = "border-wrong/60 bg-wrong/10 text-rose-100";
          else if (picked) style = "border-border/50 text-text-muted";
          return (
            <button
              key={v.name}
              disabled={!!picked}
              onClick={() => pick(v.name)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors flex items-center gap-2 ${style}`}
            >
              {v.name}
              {picked && v.riskiest && <CheckCircle2 size={14} className="text-correct" />}
              {isPicked && !v.riskiest && <XCircle size={14} className="text-wrong" />}
            </button>
          );
        })}
      </div>

      {picked && riskiest && (
        <div className="rounded-lg border border-correct/30 bg-correct/5 px-4 py-3 text-sm text-emerald-100 leading-relaxed">
          <span className="font-mono text-xs uppercase tracking-wide text-correct mr-2">{riskiest.name}</span>
          {riskiest.riskNote}
        </div>
      )}
    </div>
  );
}

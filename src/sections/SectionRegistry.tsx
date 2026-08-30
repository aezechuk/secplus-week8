import SortActivity from "../components/SortActivity";
import ChoiceActivity from "../components/ChoiceActivity";
import CalculatorActivity from "../components/CalculatorActivity";
import VendorComparisonActivity from "../components/VendorComparisonActivity";
import RiskRegisterBuilder from "../components/RiskRegisterBuilder";
import TrainingBuilder from "../components/TrainingBuilder";
import ProcessTimeline from "../components/ProcessTimeline";

import {
  WHICH_DOCUMENT,
  ROLE_MATCHING,
  ROLE_CATEGORIES,
  GOVERNANCE_STRUCTURES,
} from "../data/governance";
import {
  RISK_PROCESS_STEPS,
  RISK_PROCESS_SORT,
  QUAL_QUANT_SORT,
  SLE_ARO_ALE_SCENARIOS,
  APPETITE_SORT,
  RISK_RESPONSE_SORT,
  BIA_METRIC_SORT,
  RISK_REGISTER_SCENARIO,
  RISK_REGISTER_FIELDS,
} from "../data/risk";
import { VENDOR_COMPARISON, AGREEMENT_SORT } from "../data/thirdParty";
import { DUE_CARE_DILIGENCE_SORT, COMPLIANCE_SCENARIO, PRIVACY_SCENARIO } from "../data/compliance";
import { WHO_IS_CHECKING_SORT, PENTEST_KNOWLEDGE_SORT, RECON_SORT } from "../data/audit";
import { EMPLOYEE_SCENARIOS, TRAINING_BUILDER_QUESTIONS } from "../data/awareness";

export interface SectionInfo {
  id: string;
  bigQuestionLabel: string;
  title: string;
  activityLabel: string;
}

export const CONTENT_SECTIONS: SectionInfo[] = [
  { id: "gov-documents", bigQuestionLabel: "1 \u00b7 Governance", title: "Which Document Is It?", activityLabel: "Sorting activity" },
  { id: "gov-roles", bigQuestionLabel: "1 \u00b7 Governance", title: "Governance Roles & Structures", activityLabel: "Role-matching activity" },
  { id: "risk-process", bigQuestionLabel: "2 \u00b7 Risk Management", title: "The Risk Management Process", activityLabel: "Sorting activity" },
  { id: "risk-qual-quant", bigQuestionLabel: "2 \u00b7 Risk Management", title: "Qualitative vs. Quantitative Risk", activityLabel: "Sorting activity" },
  { id: "risk-sle-aro-ale", bigQuestionLabel: "2 \u00b7 Risk Management", title: "SLE, ARO, and ALE", activityLabel: "Calculator activity" },
  { id: "risk-appetite", bigQuestionLabel: "2 \u00b7 Risk Management", title: "Appetite, Tolerance & Threshold", activityLabel: "Sorting activity" },
  { id: "risk-response", bigQuestionLabel: "2 \u00b7 Risk Management", title: "Risk Responses", activityLabel: "Sorting activity" },
  { id: "risk-bia-metrics", bigQuestionLabel: "2 \u00b7 Risk Management", title: "RTO, RPO, MTTR & MTBF", activityLabel: "Quick-match game" },
  { id: "risk-register", bigQuestionLabel: "2 \u00b7 Risk Management", title: "Build a Risk Register Entry", activityLabel: "Builder activity" },
  { id: "vendor-comparison", bigQuestionLabel: "3 \u00b7 Third-Party Risk", title: "Which Vendor Is Riskiest?", activityLabel: "Comparison activity" },
  { id: "agreement-types", bigQuestionLabel: "3 \u00b7 Third-Party Risk", title: "Which Agreement Do We Need?", activityLabel: "Sorting activity" },
  { id: "due-care-diligence", bigQuestionLabel: "4 \u00b7 Compliance & Privacy", title: "Due Care vs. Due Diligence", activityLabel: "Sorting activity" },
  { id: "compliance-scenario", bigQuestionLabel: "4 \u00b7 Compliance & Privacy", title: "Compliance Scenario", activityLabel: "Discussion scenario" },
  { id: "privacy-scenario", bigQuestionLabel: "4 \u00b7 Compliance & Privacy", title: "Privacy Roles Scenario", activityLabel: "Discussion scenario" },
  { id: "who-is-checking", bigQuestionLabel: "5 \u00b7 Audits & Assessments", title: "Who Is Checking Us?", activityLabel: "Sorting activity" },
  { id: "pentest-knowledge", bigQuestionLabel: "5 \u00b7 Audits & Assessments", title: "Penetration Test Knowledge Levels", activityLabel: "Sorting activity" },
  { id: "recon-types", bigQuestionLabel: "5 \u00b7 Audits & Assessments", title: "Passive vs. Active Reconnaissance", activityLabel: "Sorting activity" },
  { id: "employee-scenarios", bigQuestionLabel: "6 \u00b7 Security Awareness", title: "What Should the Employee Do?", activityLabel: "Scenario quiz" },
  { id: "training-builder", bigQuestionLabel: "6 \u00b7 Security Awareness", title: "Build a Training Program", activityLabel: "Builder activity" },
];

export function renderSection(id: string, onComplete: () => void) {
  switch (id) {
    case "gov-documents":
      return <SortActivity data={WHICH_DOCUMENT} onComplete={onComplete} />;
    case "gov-roles":
      return (
        <div className="space-y-6">
          <p className="text-sm text-text-main leading-relaxed rounded-lg border border-border bg-panel/60 p-4">
            <span className="font-mono text-xs uppercase tracking-wide text-accent mr-2">Scenario</span>
            {ROLE_MATCHING.scenario}
          </p>
          <SortActivity
            data={{
              categories: ROLE_CATEGORIES,
              items: ROLE_MATCHING.items.map((r) => ({ id: r.id, label: r.label, answer: r.answer })),
            }}
            onComplete={onComplete}
          />
          <div className="grid sm:grid-cols-2 gap-3">
            {GOVERNANCE_STRUCTURES.map((g) => (
              <div key={g.term} className="rounded-lg border border-border bg-panel/40 p-3">
                <p className="font-semibold text-sm text-text-main">{g.term}</p>
                <p className="text-xs text-text-muted mt-1">{g.note}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case "risk-process":
      return (
        <div>
          <ProcessTimeline steps={RISK_PROCESS_STEPS} />
          <SortActivity data={RISK_PROCESS_SORT} onComplete={onComplete} />
        </div>
      );
    case "risk-qual-quant":
      return <SortActivity data={QUAL_QUANT_SORT} onComplete={onComplete} />;
    case "risk-sle-aro-ale":
      return <CalculatorActivity scenarios={SLE_ARO_ALE_SCENARIOS} onComplete={onComplete} />;
    case "risk-appetite":
      return <SortActivity data={APPETITE_SORT} onComplete={onComplete} />;
    case "risk-response":
      return <SortActivity data={RISK_RESPONSE_SORT} onComplete={onComplete} />;
    case "risk-bia-metrics":
      return <SortActivity data={BIA_METRIC_SORT} onComplete={onComplete} />;
    case "risk-register":
      return <RiskRegisterBuilder scenario={RISK_REGISTER_SCENARIO} fields={RISK_REGISTER_FIELDS} onComplete={onComplete} />;
    case "vendor-comparison":
      return <VendorComparisonActivity vendors={VENDOR_COMPARISON} onComplete={onComplete} />;
    case "agreement-types":
      return <SortActivity data={AGREEMENT_SORT} onComplete={onComplete} />;
    case "due-care-diligence":
      return <SortActivity data={DUE_CARE_DILIGENCE_SORT} onComplete={onComplete} />;
    case "compliance-scenario":
      return <ScenarioDiscussion title={COMPLIANCE_SCENARIO.title} scenario={COMPLIANCE_SCENARIO.scenario} prompts={COMPLIANCE_SCENARIO.prompts} onComplete={onComplete} />;
    case "privacy-scenario":
      return <PrivacyScenarioBlock onComplete={onComplete} />;
    case "who-is-checking":
      return <SortActivity data={WHO_IS_CHECKING_SORT} onComplete={onComplete} />;
    case "pentest-knowledge":
      return <SortActivity data={PENTEST_KNOWLEDGE_SORT} onComplete={onComplete} />;
    case "recon-types":
      return <SortActivity data={RECON_SORT} onComplete={onComplete} />;
    case "employee-scenarios":
      return <ChoiceActivity items={EMPLOYEE_SCENARIOS} onComplete={onComplete} />;
    case "training-builder":
      return <TrainingBuilder questions={TRAINING_BUILDER_QUESTIONS} onComplete={onComplete} />;
    default:
      return null;
  }
}

function ScenarioDiscussion({
  title,
  scenario,
  prompts,
  onComplete,
}: {
  title: string;
  scenario: string;
  prompts: { question: string; guidance: string }[];
  onComplete?: () => void;
}) {
  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <p className="font-mono text-xs uppercase tracking-wide text-accent mb-2">{title}</p>
      <p className="text-sm text-text-main leading-relaxed mb-5">{scenario}</p>
      <div className="space-y-3">
        {prompts.map((p) => (
          <details key={p.question} className="group rounded-lg border border-border bg-bg/30" onToggle={onComplete}>
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-text-main list-none flex items-center justify-between">
              {p.question}
              <span className="text-text-muted font-mono text-xs group-open:hidden">show</span>
            </summary>
            <p className="px-4 pb-3 text-sm text-text-muted leading-relaxed">{p.guidance}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function PrivacyScenarioBlock({ onComplete }: { onComplete?: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-panel/60 p-5 sm:p-6">
      <p className="font-mono text-xs uppercase tracking-wide text-accent mb-2">{PRIVACY_SCENARIO.title}</p>
      <p className="text-sm text-text-main leading-relaxed mb-5">{PRIVACY_SCENARIO.scenario}</p>
      <p className="text-sm font-medium text-text-main mb-3">{PRIVACY_SCENARIO.roleQuestion}</p>
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        {PRIVACY_SCENARIO.roles.map((r) => (
          <div key={r.role} className="rounded-lg border border-border bg-bg/30 p-3">
            <p className="font-mono text-xs text-accent uppercase">{r.role}</p>
            <p className="text-xs text-text-muted mt-1">{r.answer}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {PRIVACY_SCENARIO.followUps.map((p) => (
          <details key={p.question} className="group rounded-lg border border-border bg-bg/30" onToggle={onComplete}>
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-text-main list-none flex items-center justify-between">
              {p.question}
              <span className="text-text-muted font-mono text-xs group-open:hidden">show</span>
            </summary>
            <p className="px-4 pb-3 text-sm text-text-muted leading-relaxed">{p.guidance}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

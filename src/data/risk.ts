import type {
  SortActivityData,
  CalculatorScenario,
  RiskRegisterField,
} from "../types";

/* ---- Risk process sorting: classify examples by assessment type ---- */
export const RISK_PROCESS_STEPS = [
  "Identify",
  "Assess",
  "Analyze",
  "Prioritize",
  "Respond",
  "Monitor",
  "Report",
];

export const ASSESSMENT_FREQUENCY_TYPES = ["Ad hoc", "One-time", "Recurring", "Continuous"];

export const RISK_PROCESS_SORT: SortActivityData = {
  categories: ASSESSMENT_FREQUENCY_TYPES,
  items: [
    {
      id: "rp1",
      label: "A new law just passed, so leadership orders an immediate review of affected systems.",
      answer: "Ad hoc",
      note: "Triggered by an unplanned event, not a schedule.",
    },
    {
      id: "rp2",
      label: "Before acquiring a company, its systems are assessed a single time as part of due diligence.",
      answer: "One-time",
      note: "A single assessment tied to a specific event, not repeated.",
    },
    {
      id: "rp3",
      label: "Every quarter, the security team reassesses the top ten risks in the register.",
      answer: "Recurring",
      note: "Happens on a fixed, repeating schedule.",
    },
    {
      id: "rp4",
      label: "A vulnerability scanner runs constantly in the background, flagging new issues the moment they appear.",
      answer: "Continuous",
      note: "Always running, not tied to a schedule or single trigger.",
    },
    {
      id: "rp5",
      label: "After a competitor suffers a breach, leadership asks for a one-off review of similar exposure.",
      answer: "Ad hoc",
      note: "Reactive and unplanned — driven by an external event.",
    },
  ],
};

/* ---- Qualitative vs quantitative sorting ---- */
export const QUAL_QUANT_TYPES = ["Qualitative", "Quantitative"];

export const QUAL_QUANT_SORT: SortActivityData = {
  categories: QUAL_QUANT_TYPES,
  items: [
    { id: "qq1", label: "\"This risk is rated High.\"", answer: "Qualitative" },
    { id: "qq2", label: "\"This risk could cost the company $250,000 per year.\"", answer: "Quantitative" },
    { id: "qq3", label: "\"There's a Medium likelihood this happens again.\"", answer: "Qualitative" },
    { id: "qq4", label: "\"We expect this to happen 0.5 times per year.\"", answer: "Quantitative" },
    { id: "qq5", label: "\"Impact: Critical. Likelihood: Low.\"", answer: "Qualitative" },
    { id: "qq6", label: "\"Expected annual loss: $40,000.\"", answer: "Quantitative" },
  ],
};

/* ---- SLE / ARO / ALE calculator scenarios ---- */
export const SLE_ARO_ALE_SCENARIOS: CalculatorScenario[] = [
  {
    id: "ale1",
    prompt: "A ransomware incident would cost $100,000 and is expected once every 5 years.",
    sle: 100000,
    aro: 0.2,
    explanation: "ARO = 1 event / 5 years = 0.2. ALE = $100,000 × 0.2 = $20,000 per year.",
  },
  {
    id: "ale2",
    prompt: "A stolen laptop costs the company $3,000 to replace and respond to, and this happens about twice a year.",
    sle: 3000,
    aro: 2,
    explanation: "ARO = 2 (twice a year). ALE = $3,000 × 2 = $6,000 per year.",
  },
  {
    id: "ale3",
    prompt: "A data center outage would cost $500,000 and is expected once every 10 years.",
    sle: 500000,
    aro: 0.1,
    explanation: "ARO = 1 event / 10 years = 0.1. ALE = $500,000 × 0.1 = $50,000 per year.",
  },
  {
    id: "ale4",
    prompt: "A phishing-caused account compromise costs about $8,000 to remediate and happens roughly 4 times per year.",
    sle: 8000,
    aro: 4,
    explanation: "ARO = 4. ALE = $8,000 × 4 = $32,000 per year.",
  },
];

/* ---- Risk appetite / tolerance / threshold ---- */
export const APPETITE_TOLERANCE_THRESHOLD = ["Appetite", "Tolerance", "Threshold"];

export const APPETITE_SORT: SortActivityData = {
  categories: APPETITE_TOLERANCE_THRESHOLD,
  items: [
    {
      id: "att1",
      label: "\"We accept up to 30 minutes of downtime.\"",
      answer: "Tolerance",
      note: "An acceptable range/variation around an objective (uptime).",
    },
    {
      id: "att2",
      label: "\"More than 30 minutes of downtime requires executive escalation.\"",
      answer: "Threshold",
      note: "The specific point where risk becomes unacceptable and triggers action.",
    },
    {
      id: "att3",
      label: "\"As a company, we're generally willing to take on new-market risk to grow fast.\"",
      answer: "Appetite",
      note: "An overall, general willingness to pursue risk — an expansionary posture.",
    },
    {
      id: "att4",
      label: "\"We're comfortable with a conservative approach — we'd rather grow slowly and safely.\"",
      answer: "Appetite",
      note: "Describes the organization's overall risk posture, not one specific rule.",
    },
    {
      id: "att5",
      label: "\"Response times can vary between 200ms and 500ms without concern.\"",
      answer: "Tolerance",
      note: "An acceptable band of variation, not the organization's overall stance.",
    },
  ],
};

/* ---- Risk responses ---- */
export const RISK_RESPONSE_TYPES = ["Mitigate", "Transfer", "Accept", "Avoid", "Exception", "Exemption"];

export const RISK_RESPONSE_SORT: SortActivityData = {
  categories: RISK_RESPONSE_TYPES,
  items: [
    {
      id: "rr1",
      label: "A legacy server can't be patched, so it's segmented onto its own VLAN and closely monitored.",
      answer: "Mitigate",
      note: "Reducing likelihood/impact without eliminating the underlying risk.",
    },
    {
      id: "rr2",
      label: "The company purchases cyber insurance to cover breach costs.",
      answer: "Transfer",
      note: "Shifting the financial impact of the risk to a third party.",
    },
    {
      id: "rr3",
      label: "The company knowingly continues using a low-impact legacy tool, deciding the risk is small enough to live with.",
      answer: "Accept",
      note: "Knowingly retaining the risk as-is.",
    },
    {
      id: "rr4",
      label: "The company stops offering a product feature because the risk isn't worth the benefit.",
      answer: "Avoid",
      note: "Eliminating the risky activity entirely.",
    },
    {
      id: "rr5",
      label: "A specific system is temporarily allowed to skip a control while a compensating fix is put in place.",
      answer: "Exception",
      note: "A temporary, tracked deviation from policy — expected to be resolved.",
    },
    {
      id: "rr6",
      label: "A system is permanently excused from a requirement because it genuinely doesn't apply to it.",
      answer: "Exemption",
      note: "A more permanent excusal, usually because the requirement doesn't fit the situation.",
    },
  ],
};

/* ---- RTO / RPO / MTTR / MTBF ---- */
export const BIA_METRICS = ["RTO", "RPO", "MTTR", "MTBF"];

export const BIA_METRIC_SORT: SortActivityData = {
  categories: BIA_METRICS,
  items: [
    { id: "bia1", label: "\"The system must be back online within four hours.\"", answer: "RTO", note: "How long the business can be down — Recovery Time Objective." },
    { id: "bia2", label: "\"We can lose no more than 30 minutes of transactions.\"", answer: "RPO", note: "How much data loss is acceptable — Recovery Point Objective." },
    { id: "bia3", label: "\"Repair usually takes about 45 minutes.\"", answer: "MTTR", note: "Average time to repair or restore — Mean Time To Repair." },
    { id: "bia4", label: "\"The device normally runs 2,000 hours before it fails.\"", answer: "MTBF", note: "Average operating time between failures — Mean Time Between Failures." },
    { id: "bia5", label: "\"How far back can we afford to lose data?\"", answer: "RPO", note: "This is the defining question RPO answers." },
    { id: "bia6", label: "\"How quickly must this service be restored?\"", answer: "RTO", note: "This is the defining question RTO answers." },
  ],
};

/* ---- Risk register builder ---- */
export const RISK_REGISTER_SCENARIO =
  "A company has an unpatched legacy application that is exposed to internal users only.";

export const RISK_REGISTER_FIELDS: RiskRegisterField[] = [
  { key: "risk", label: "Risk description", placeholder: "What could go wrong?", sampleAnswer: "Unpatched legacy application could be exploited by an internal user or compromised account." },
  { key: "likelihood", label: "Likelihood", placeholder: "Low / Medium / High", sampleAnswer: "Medium — internal-only access limits exposure, but the vulnerability is real and known." },
  { key: "impact", label: "Impact", placeholder: "Low / Medium / High", sampleAnswer: "High — the application may have access to sensitive internal data." },
  { key: "owner", label: "Risk owner", placeholder: "Who is accountable?", sampleAnswer: "The application owner / department manager responsible for the system." },
  { key: "response", label: "Response", placeholder: "Mitigate / Transfer / Accept / Avoid", sampleAnswer: "Mitigate — segment the application and restrict access until it can be patched or replaced." },
  { key: "indicator", label: "Key risk indicator", placeholder: "What would signal this is getting worse?", sampleAnswer: "Number of failed login attempts, or detection of unusual internal access patterns." },
  { key: "threshold", label: "Threshold", placeholder: "What triggers escalation?", sampleAnswer: "Any confirmed unauthorized access attempt triggers immediate executive notification." },
];

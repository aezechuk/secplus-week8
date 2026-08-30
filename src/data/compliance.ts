import type { SortActivityData } from "../types";

export const DUE_CARE_DILIGENCE_TYPES = ["Due diligence", "Due care"];

export const DUE_CARE_DILIGENCE_SORT: SortActivityData = {
  categories: DUE_CARE_DILIGENCE_TYPES,
  items: [
    { id: "dc1", label: "Reviewing a vendor's security controls and audit history before signing a contract.", answer: "Due diligence", note: "Investigating and understanding risk before a decision." },
    { id: "dc2", label: "Actually implementing the security controls that were identified as necessary.", answer: "Due care", note: "Taking reasonable action to protect the organization." },
    { id: "dc3", label: "Researching a new law's requirements before it takes effect.", answer: "Due diligence", note: "Understanding an obligation before acting on it." },
    { id: "dc4", label: "Patching a known vulnerability after being told it needs fixing.", answer: "Due care", note: "Following through with the reasonable action itself." },
    { id: "dc5", label: "Interviewing three candidate cloud providers about their compliance posture.", answer: "Due diligence", note: "Investigating before committing to a decision." },
  ],
};

export const COMPLIANCE_SCENARIO = {
  title: "The unapproved cloud service",
  scenario:
    "A healthcare company discovers that employees have been storing regulated patient data in a personal, unapproved cloud storage service.",
  prompts: [
    { question: "What compliance concerns exist here?", guidance: "Regulated health data (like HIPAA-covered information) stored outside approved, monitored, and secured systems — likely a reportable compliance violation." },
    { question: "Who should be notified?", guidance: "Compliance/legal teams internally, and potentially regulators or affected patients, depending on what the law requires and what data was exposed." },
    { question: "What evidence may be needed?", guidance: "Logs showing what data was uploaded, when, by whom, and whether the unapproved service was ever accessed by unauthorized parties." },
    { question: "What consequence could occur?", guidance: "Regulatory fines, mandatory breach notification, reputational damage, and possible loss of certification or contracts." },
    { question: "What control could reduce recurrence?", guidance: "Data loss prevention (DLP) to block uploads to unapproved services, plus clearer policy and training on approved storage." },
  ],
};

export const PRIVACY_SCENARIO = {
  title: "The online learning platform",
  scenario: "A student provides personal information — name, birthdate, grades — to an online learning platform used by their school.",
  roleQuestion: "Who fills each privacy role here?",
  roles: [
    { role: "Data subject", answer: "The student — the individual the personal data is about." },
    { role: "Controller", answer: "The school — decides why the data is collected and how it will be used." },
    { role: "Processor", answer: "The platform provider — processes the data on the school's behalf, under its instructions." },
  ],
  followUps: [
    { question: "Who decides why the data is collected?", guidance: "The controller (the school) — it sets the purpose and means of processing." },
    { question: "Who actually processes it day to day?", guidance: "The processor (the platform vendor), acting under the controller's instructions." },
    { question: "How long should it be retained?", guidance: "Only as long as necessary for the stated purpose, per the organization's data retention policy — not indefinitely." },
    { question: "What happens if deletion is legally requested?", guidance: "The right to be forgotten may apply — the controller must ensure the data (and any copies held by the processor) is properly deleted, where legally required." },
  ],
};

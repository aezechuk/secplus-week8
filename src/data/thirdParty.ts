import type { VendorProfile, SortActivityData } from "../types";

export const VENDOR_COMPARISON: VendorProfile[] = [
  {
    name: "Vendor A — NimbusDocs",
    encryption: "AES-256 at rest and in transit",
    auditReports: "SOC 2 Type II, renewed annually",
    incidentNotification: "Within 24 hours, contractually guaranteed",
    subcontractors: "Two, both disclosed and reviewed",
    geography: "Data stored in-region only",
    accessLevel: "Read-only access to a single data category",
    availability: "99.95% uptime SLA",
    dataHandling: "Data deleted within 30 days of contract end",
    rightToAudit: "Granted, with 30 days' notice",
    backups: "Daily, tested quarterly",
    riskiest: false,
    riskNote: "Strong controls, clear evidence, and contractual accountability across the board.",
  },
  {
    name: "Vendor B — Skyloop Solutions",
    encryption: "Encryption \"available\" but not enabled by default",
    auditReports: "Self-attestation only, no third-party audit",
    incidentNotification: "\"As soon as reasonably possible\" — no defined timeframe",
    subcontractors: "Undisclosed number, not reviewed",
    geography: "Data may be stored in multiple undisclosed countries",
    accessLevel: "Full administrative access to the shared environment",
    availability: "No formal SLA",
    dataHandling: "No documented data deletion process",
    rightToAudit: "Not offered",
    backups: "Unclear — vendor says backups \"exist\"",
    riskiest: true,
    riskNote: "Vague answers, no independent evidence, broad access, and no accountability if something goes wrong — this is the highest-risk vendor.",
  },
  {
    name: "Vendor C — Cascade Systems",
    encryption: "AES-128 at rest, TLS in transit",
    auditReports: "ISO 27001 certified, 2 years old",
    incidentNotification: "Within 72 hours",
    subcontractors: "One, disclosed",
    geography: "Data stored regionally, backups stored abroad",
    accessLevel: "Scoped access limited to necessary functions",
    availability: "99.5% uptime SLA",
    dataHandling: "Data deletion available on request",
    rightToAudit: "Granted, with 90 days' notice",
    backups: "Weekly",
    riskiest: false,
    riskNote: "Reasonable controls overall, though the certification is aging and backups stored abroad add some complexity.",
  },
];

export const AGREEMENT_TYPES = ["SLA", "NDA", "SOW", "MSA", "MOU", "MOA", "BPA"];

export const AGREEMENT_SORT: SortActivityData = {
  categories: AGREEMENT_TYPES,
  items: [
    { id: "ag1", label: "Vendor guarantees 99.9% uptime, with defined response times for outages.", answer: "SLA", note: "Service Level Agreement — defines measurable service expectations." },
    { id: "ag2", label: "A consultant agrees they cannot disclose any confidential information they encounter.", answer: "NDA", note: "Non-Disclosure Agreement — protects confidential information." },
    { id: "ag3", label: "A consultant will perform a penetration test over five days, with a defined scope and deliverable report.", answer: "SOW", note: "Statement of Work — specific tasks, deliverables, timeline, and scope." },
    { id: "ag4", label: "General legal and payment terms are set once and apply to all future projects with this vendor.", answer: "MSA", note: "Master Service Agreement — broad terms for an ongoing relationship." },
    { id: "ag5", label: "Two government agencies document their intent to cooperate on a shared initiative, informally.", answer: "MOU", note: "Memorandum of Understanding — documents mutual understanding, less formal/binding." },
    { id: "ag6", label: "Two organizations formally define which party is responsible for which specific security controls.", answer: "MOA", note: "Memorandum of Agreement — more formal than an MOU, spells out responsibilities." },
    { id: "ag7", label: "Two companies formally agree to the terms of an ongoing joint business partnership.", answer: "BPA", note: "Business Partnership Agreement — governs the partnership itself." },
  ],
};

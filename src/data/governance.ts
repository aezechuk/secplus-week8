import type { SortActivityData } from "../types";

export const DOCUMENT_TYPES = ["Policy", "Standard", "Procedure", "Guideline", "Playbook"];

export const WHICH_DOCUMENT: SortActivityData = {
  categories: DOCUMENT_TYPES,
  items: [
    {
      id: "d1",
      label: "Employees may not install unauthorized software on company devices.",
      answer: "Policy",
      note: "A high-level rule setting expectations for behavior — the acceptable use policy in action.",
    },
    {
      id: "d2",
      label: "Passwords must contain at least 14 characters.",
      answer: "Standard",
      note: "A specific, measurable, required rule — exactly what a standard is for.",
    },
    {
      id: "d3",
      label: "Follow these six steps when terminating an employee's access.",
      answer: "Procedure",
      note: "Step-by-step instructions for carrying out a task — the defining feature of a procedure.",
    },
    {
      id: "d4",
      label: "Organizations should consider encrypting portable sensitive data.",
      answer: "Guideline",
      note: "\"Should consider\" is the tell — recommended, not mandatory. That's a guideline.",
    },
    {
      id: "d5",
      label: "When ransomware is detected, isolate the device and notify incident response.",
      answer: "Playbook",
      note: "Specific response steps for a known situation — a playbook, not a general procedure.",
    },
    {
      id: "d6",
      label: "All new hires must complete security awareness training within their first week.",
      answer: "Policy",
      note: "A high-level expectation about what must happen, without listing the exact steps.",
    },
    {
      id: "d7",
      label: "Disk encryption must use AES-256 or stronger.",
      answer: "Standard",
      note: "A specific, required technical rule that supports a broader policy.",
    },
  ],
};

export interface RoleScenario {
  id: string;
  label: string;
  answer: string;
}

export const ROLE_CATEGORIES = ["Data subject", "Controller", "Processor", "Custodian/Steward"];

export const ROLE_MATCHING: { scenario: string; items: RoleScenario[] } = {
  scenario:
    "A school district uses a cloud-based learning platform (a SaaS vendor) so students can submit assignments and track grades.",
  items: [
    { id: "r1", label: "A student entering assignments into the platform", answer: "Data subject" },
    { id: "r2", label: "The school district, which decides what student data is collected and why", answer: "Controller" },
    { id: "r3", label: "The SaaS provider, which processes the data on the district's behalf", answer: "Processor" },
    { id: "r4", label: "The district's database administrator, who maintains and protects the data day to day", answer: "Custodian/Steward" },
  ],
};

export const GOVERNANCE_STRUCTURES = [
  { term: "Centralized", note: "One group (often a security team or CISO) makes governance decisions for the whole organization." },
  { term: "Decentralized", note: "Individual departments or business units make their own governance decisions within broad guardrails." },
  { term: "Board / Committee", note: "A formal body (board of directors, security steering committee) sets direction and reviews major decisions." },
  { term: "Government entity", note: "An external regulator or agency that imposes requirements the organization must follow." },
];

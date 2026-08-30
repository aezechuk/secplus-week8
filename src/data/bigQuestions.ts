import type { BigQuestion } from "../types";

export const BIG_QUESTIONS: BigQuestion[] = [
  {
    id: "governance",
    number: 1,
    title: "Governance",
    question: "How does an organization govern security?",
    sectionIds: ["gov-documents", "gov-roles"],
  },
  {
    id: "risk",
    number: 2,
    title: "Risk Management",
    question: "How does an organization identify and manage risk?",
    sectionIds: [
      "risk-process",
      "risk-qual-quant",
      "risk-sle-aro-ale",
      "risk-appetite",
      "risk-response",
      "risk-bia-metrics",
      "risk-register",
    ],
  },
  {
    id: "thirdparty",
    number: 3,
    title: "Third-Party Risk",
    question: "How does an organization manage third-party and vendor risk?",
    sectionIds: ["vendor-comparison", "agreement-types"],
  },
  {
    id: "compliance",
    number: 4,
    title: "Compliance & Privacy",
    question: "How does an organization stay compliant?",
    sectionIds: ["due-care-diligence", "compliance-scenario", "privacy-scenario"],
  },
  {
    id: "audit",
    number: 5,
    title: "Audits & Assessments",
    question: "How does an organization test and audit itself?",
    sectionIds: ["who-is-checking", "pentest-knowledge", "recon-types"],
  },
  {
    id: "awareness",
    number: 6,
    title: "Security Awareness",
    question: "How does an organization train people to behave securely?",
    sectionIds: ["employee-scenarios", "training-builder"],
  },
];

import type { SortActivityData } from "../types";

export const WHO_IS_CHECKING_TYPES = ["Self-assessment", "Internal audit", "Regulatory examination", "Independent third-party audit"];

export const WHO_IS_CHECKING_SORT: SortActivityData = {
  categories: WHO_IS_CHECKING_TYPES,
  items: [
    { id: "wc1", label: "Employees evaluate their own team's controls using a standard checklist.", answer: "Self-assessment", note: "The team being reviewed does the reviewing." },
    { id: "wc2", label: "The company's own internal audit team evaluates security controls across departments.", answer: "Internal audit", note: "Employed by the organization, but independent of the team being audited." },
    { id: "wc3", label: "A government regulator reviews the company's compliance with a specific law.", answer: "Regulatory examination", note: "Conducted by an external government body with legal authority." },
    { id: "wc4", label: "An outside accounting or security firm is hired to evaluate controls and issue a report.", answer: "Independent third-party audit", note: "Fully external, hired specifically for objectivity." },
  ],
};

export const PENTEST_KNOWLEDGE_TYPES = ["Known environment", "Partially known environment", "Unknown environment"];

export const PENTEST_KNOWLEDGE_SORT: SortActivityData = {
  categories: PENTEST_KNOWLEDGE_TYPES,
  items: [
    { id: "pk1", label: "Tester receives network diagrams, credentials, and source code before starting.", answer: "Known environment", note: "Full internal information provided up front." },
    { id: "pk2", label: "Tester receives only the company's public IP address range.", answer: "Partially known environment", note: "Some information, but far from complete." },
    { id: "pk3", label: "Tester receives nothing beyond the company's name and has to discover everything else.", answer: "Unknown environment", note: "Closest to what a real external attacker would face." },
    { id: "pk4", label: "Tester is given a list of in-scope applications and basic architecture, but no credentials.", answer: "Partially known environment", note: "Meaningful information, but not full internal access." },
  ],
};

export const RECON_TYPES = ["Passive", "Active"];

export const RECON_SORT: SortActivityData = {
  categories: RECON_TYPES,
  items: [
    { id: "rec1", label: "Reviewing a company's public website and job postings for technology clues.", answer: "Passive", note: "No direct interaction with target systems." },
    { id: "rec2", label: "Searching social media for employee names and roles.", answer: "Passive", note: "Public information gathering, no direct contact with systems." },
    { id: "rec3", label: "Running a port scan against the target's IP range.", answer: "Active", note: "Directly interacting with — and potentially alerting — target systems." },
    { id: "rec4", label: "Sending DNS queries to map out subdomains.", answer: "Active", note: "Direct interaction with the target's infrastructure." },
    { id: "rec5", label: "Performing a ping sweep to find live hosts on a network.", answer: "Active", note: "Directly touches target systems to get a response." },
    { id: "rec6", label: "Looking up domain registration records through a public records search.", answer: "Passive", note: "Uses publicly available records without touching target systems." },
  ],
};

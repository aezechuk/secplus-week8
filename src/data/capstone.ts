import type { CapstoneCategory } from "../types";

export const CAPSTONE_INTRO =
  "You have just become the security manager for a growing company. Here's what you've inherited:";

export const CAPSTONE_FACTS = [
  "A new SaaS vendor is being onboarded",
  "Employees keep clicking phishing links",
  "An unpatched legacy application is still in production",
  "The company holds customer PII",
  "There are no documented disaster recovery targets",
  "Employee offboarding is inconsistent",
  "A recent audit turned up findings",
  "There's no formal risk register",
  "A vendor has privileged access to internal systems",
  "Employees are using personal devices for work",
];

export const CAPSTONE_CATEGORIES: CapstoneCategory[] = [
  {
    id: "governance",
    title: "Governance",
    prompts: [
      "What policy, standard, or procedure is missing?",
      "What role should own this issue?",
    ],
    options: [
      { text: "Write a BYOD policy and assign the CISO as accountable owner", points: 3, feedback: "Strong — this directly addresses the personal-device gap with clear ownership." },
      { text: "Write an offboarding procedure and assign IT operations as owner", points: 3, feedback: "Strong — inconsistent offboarding is exactly a procedure gap, and IT ops is a sensible owner." },
      { text: "Do nothing until the next audit cycle", points: 0, feedback: "This leaves multiple known gaps unaddressed with no plan." },
      { text: "Write a single broad policy covering everything at once, with no clear owner", points: 1, feedback: "Some credit for action, but vague policies without ownership rarely get enforced." },
    ],
  },
  {
    id: "risk",
    title: "Risk",
    prompts: [
      "What belongs in the risk register?",
      "What treatment should be selected?",
      "What metric is relevant?",
    ],
    options: [
      { text: "Add the unpatched legacy app to the register, mitigate via segmentation, track RTO for the app", points: 3, feedback: "Strong — this is a textbook register entry with a realistic treatment and a relevant metric." },
      { text: "Accept the legacy application risk with no documentation", points: 0, feedback: "Acceptance can be valid, but undocumented acceptance isn't — there's no register entry or owner." },
      { text: "Transfer the risk via insurance and stop there", points: 1, feedback: "Transfer helps with financial impact but doesn't address the technical exposure at all." },
      { text: "Add it to the register, assign an owner, and set a patch/replacement deadline as the response", points: 3, feedback: "Strong — documented, owned, and has a concrete treatment plan." },
    ],
  },
  {
    id: "thirdparty",
    title: "Third Party",
    prompts: [
      "What vendor evidence or agreement is needed?",
      "Is a right-to-audit clause appropriate?",
      "What should be monitored?",
    ],
    options: [
      { text: "Require a SOC 2 report and add a right-to-audit clause given the vendor's privileged access", points: 3, feedback: "Strong — privileged access justifies both independent evidence and audit rights." },
      { text: "Trust the vendor's word since they seem professional", points: 0, feedback: "No independent evidence at all for a vendor with privileged access is a real gap." },
      { text: "Require a SOC 2 report but skip the right-to-audit clause", points: 2, feedback: "Good first step, but given privileged access, right-to-audit is worth pushing for too." },
      { text: "Set up ongoing monitoring of the vendor's access patterns after onboarding", points: 3, feedback: "Strong — ongoing vendor monitoring matters just as much as upfront due diligence." },
    ],
  },
  {
    id: "compliance",
    title: "Compliance & Privacy",
    prompts: [
      "What privacy roles exist?",
      "What compliance concern exists?",
      "What records should be retained?",
    ],
    options: [
      { text: "Identify the company as controller and the SaaS vendor as processor for customer PII, document a retention schedule", points: 3, feedback: "Strong — correctly maps privacy roles and adds a concrete retention control." },
      { text: "Assume the vendor handles all compliance obligations since they process the data", points: 0, feedback: "The controller (the company) remains accountable even when a processor handles the data." },
      { text: "Document data flows involving customer PII and flag any handled by the new vendor", points: 2, feedback: "Good practical step, though it stops short of a full retention/role mapping." },
      { text: "Wait for a compliance complaint before taking action", points: 0, feedback: "Reactive-only compliance is exactly what leads to fines and findings." },
    ],
  },
  {
    id: "audit",
    title: "Audit & Assessment",
    prompts: [
      "What type of audit or assessment would help?",
      "What penetration-testing approach is appropriate?",
    ],
    options: [
      { text: "Schedule an internal audit to follow up on the recent findings, plus a known-environment pentest of the legacy app", points: 3, feedback: "Strong — directly follows up on findings and uses full context where it's available (internal system)." },
      { text: "Ignore the recent audit findings since the auditors already left", points: 0, feedback: "Findings need remediation and follow-up, not dismissal." },
      { text: "Commission an unknown-environment pentest simulating an external attacker across the whole company", points: 2, feedback: "Reasonable for testing overall exposure, though it may not efficiently target the known legacy app issue." },
      { text: "Rely only on the vendor's own self-assessment for everything", points: 0, feedback: "Self-assessment alone provides no independent verification." },
    ],
  },
  {
    id: "awareness",
    title: "Awareness",
    prompts: [
      "What training should employees receive?",
      "Should training be initial, recurring, or targeted?",
    ],
    options: [
      { text: "Enroll employees who click phishing links in targeted, recurring phishing-recognition training", points: 3, feedback: "Strong — targeted at the actual problem, with a recurring cadence." },
      { text: "Send a single company-wide email reminder about phishing", points: 1, feedback: "Some awareness value, but a one-time email rarely changes behavior long-term." },
      { text: "Add BYOD and remote-work safety topics to onboarding and annual refreshers", points: 3, feedback: "Strong — matches the personal-device issue with both initial and recurring coverage." },
      { text: "Skip training and rely on technical controls alone", points: 0, feedback: "Technical controls matter, but people remain part of the security architecture — training can't be skipped entirely." },
    ],
  },
];

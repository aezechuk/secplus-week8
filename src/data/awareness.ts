import type { ChoiceItem } from "../types";

export const EMPLOYEE_SCENARIOS: ChoiceItem[] = [
  {
    id: "es1",
    prompt: "You get an unexpected MFA push notification while you're not trying to log in to anything.",
    options: [
      { text: "Approve it so the notifications stop", correct: false, explanation: "Approving an MFA prompt you didn't request can hand an attacker access to your account." },
      { text: "Deny it and report it to security", correct: true, explanation: "Correct. An unexpected MFA prompt usually means someone else has your password and is trying to get in." },
      { text: "Ignore it completely", correct: false, explanation: "Ignoring it means security never learns your credentials may be compromised." },
      { text: "Change your password a week later", correct: false, explanation: "Too slow — this needs to be reported immediately, not delayed." },
    ],
    explanation: "Unexpected MFA prompts are one of the clearest signs of a credential compromise attempt in progress.",
  },
  {
    id: "es2",
    prompt: "You find a USB drive in the parking lot with no label on it.",
    options: [
      { text: "Plug it into your work laptop to see who it belongs to", correct: false, explanation: "This is a classic social engineering tactic — the drive may contain malware set to run automatically." },
      { text: "Give it to security/IT without plugging it in anywhere", correct: true, explanation: "Correct. Unknown removable media should be handed to security, never plugged into any device." },
      { text: "Take it home and check it on your personal computer instead", correct: false, explanation: "Still risky — and it doesn't get the drive to the people who can safely handle it." },
      { text: "Throw it away", correct: false, explanation: "Security may want to examine it — and simply discarding it doesn't address why it was there." },
    ],
    explanation: "\"Dropped USB\" is a well-known physical social engineering technique.",
  },
  {
    id: "es3",
    prompt: "You get an urgent message that appears to be from the CEO, asking you to buy gift cards immediately for a client gift.",
    options: [
      { text: "Buy the gift cards right away since it's urgent", correct: false, explanation: "Urgency plus gift cards is a textbook business email compromise (BEC) scam pattern." },
      { text: "Verify the request through a separate, known channel before acting", correct: true, explanation: "Correct. Verify unusual or urgent financial requests through a different, trusted communication channel — never just reply to the message." },
      { text: "Reply asking for more details", correct: false, explanation: "Replying still engages with a channel that may be spoofed or compromised — verify independently instead." },
      { text: "Forward it to a coworker to handle", correct: false, explanation: "This doesn't verify legitimacy — it just passes the risk along." },
    ],
    explanation: "Executive impersonation combined with urgency and gift cards is one of the most common BEC patterns.",
  },
  {
    id: "es4",
    prompt: "You need to step away from your desk for a few minutes and your laptop is unlocked in a public area.",
    options: [
      { text: "Leave it — you'll be right back", correct: false, explanation: "Even a short window is enough time for someone to access an unlocked device." },
      { text: "Lock the screen before walking away", correct: true, explanation: "Correct. Locking your screen takes seconds and prevents anyone nearby from accessing your session." },
      { text: "Turn the monitor off", correct: false, explanation: "This doesn't lock the session — the laptop is still fully accessible." },
      { text: "Ask a stranger nearby to watch it", correct: false, explanation: "This doesn't secure the device and introduces a new, unverified risk." },
    ],
    explanation: "Locking devices when stepping away is one of the simplest and most effective daily security habits.",
  },
  {
    id: "es5",
    prompt: "A coworker asks you to share your password so they can \"quickly check something\" while you're out.",
    options: [
      { text: "Share it since it's just a coworker", correct: false, explanation: "Passwords should never be shared, even with trusted coworkers — it breaks accountability and violates policy." },
      { text: "Decline and suggest they request their own access or ask IT", correct: true, explanation: "Correct. Password sharing should always be declined — access should go through proper channels instead." },
      { text: "Share it but ask them to change it back after", correct: false, explanation: "Sharing credentials at all is the problem, regardless of any follow-up." },
      { text: "Write it down for them so it's not said out loud", correct: false, explanation: "The medium doesn't matter — sharing the password itself is the violation." },
    ],
    explanation: "Password sharing, even with good intentions, breaks the ability to know who actually took an action.",
  },
  {
    id: "es6",
    prompt: "You're working remotely from a coffee shop and need to access internal company systems using the shop's open Wi-Fi.",
    options: [
      { text: "Connect directly to the open Wi-Fi and get to work", correct: false, explanation: "Open Wi-Fi networks are easy to intercept traffic on without additional protection." },
      { text: "Use the company VPN before accessing anything internal", correct: true, explanation: "Correct. A VPN encrypts your traffic, protecting it even on an untrusted network." },
      { text: "Wait until you're back home to do any work", correct: false, explanation: "Not necessary — using a VPN makes public Wi-Fi reasonably safe for work." },
      { text: "Use your phone's browser instead of your laptop", correct: false, explanation: "Switching devices doesn't fix the underlying network risk." },
    ],
    explanation: "A VPN is the standard control for safely using untrusted networks while working remotely.",
  },
  {
    id: "es7",
    prompt: "You want to install a helpful-looking productivity app you found online, but it's not on the company's approved software list.",
    options: [
      { text: "Install it — it looks harmless and will help you work faster", correct: false, explanation: "Unsanctioned software can introduce malware, unpatched vulnerabilities, or data-handling risks the company hasn't reviewed." },
      { text: "Request it through IT's software approval process first", correct: true, explanation: "Correct. Getting software reviewed and approved keeps it from becoming an unmanaged risk." },
      { text: "Install it only on days you work from home", correct: false, explanation: "The risk doesn't change based on location — it's still unapproved software on a company device." },
      { text: "Ask a coworker if they've used it before installing", correct: false, explanation: "A coworker's experience doesn't substitute for an actual security review." },
    ],
    explanation: "Unsanctioned software is a common way unmanaged risk enters an otherwise well-controlled environment.",
  },
];

export interface TrainingBuilderOption {
  key: string;
  label: string;
}

export const TRAINING_BUILDER_QUESTIONS: {
  id: string;
  question: string;
  options: TrainingBuilderOption[];
}[] = [
  {
    id: "audience",
    question: "Who needs this training?",
    options: [
      { key: "all", label: "All employees" },
      { key: "newhires", label: "New hires only" },
      { key: "targeted", label: "A specific team (e.g. finance, IT)" },
      { key: "failed", label: "Employees who failed a recent phishing simulation" },
    ],
  },
  {
    id: "topics",
    question: "What topics should it cover?",
    options: [
      { key: "phishing", label: "Recognizing and reporting phishing" },
      { key: "password", label: "Password management" },
      { key: "media", label: "Removable media and physical security" },
      { key: "remote", label: "Safe remote/hybrid work practices" },
    ],
  },
  {
    id: "cadence",
    question: "How often should it run?",
    options: [
      { key: "initial", label: "Initial training only (onboarding)" },
      { key: "annual", label: "Recurring, annually" },
      { key: "quarterly", label: "Recurring, quarterly" },
      { key: "continuous", label: "Continuous (ongoing simulated phishing)" },
    ],
  },
  {
    id: "tracking",
    question: "How is completion tracked?",
    options: [
      { key: "lms", label: "Learning management system completion record" },
      { key: "quiz", label: "Pass/fail quiz score" },
      { key: "manager", label: "Manager sign-off" },
      { key: "sim", label: "Simulated phishing click/report rate" },
    ],
  },
  {
    id: "failure",
    question: "What happens when someone fails a simulation?",
    options: [
      { key: "retrain", label: "Automatic enrollment in targeted retraining" },
      { key: "manager-notify", label: "Manager is notified" },
      { key: "repeat-sim", label: "More frequent simulations for that person" },
      { key: "none", label: "Nothing formal happens" },
    ],
  },
];

export type BigQuestionId =
  | "governance"
  | "risk"
  | "thirdparty"
  | "compliance"
  | "audit"
  | "awareness";

export interface BigQuestion {
  id: BigQuestionId;
  number: number;
  title: string;
  question: string;
  sectionIds: string[];
}

export interface ChoiceOption {
  text: string;
  correct: boolean;
  explanation?: string;
}

export interface ChoiceItem {
  id: string;
  prompt: string;
  options: ChoiceOption[];
  explanation: string;
}

export interface SortCategoryItem {
  id: string;
  label: string;
  answer: string;
  note?: string;
}

export interface SortActivityData {
  categories: string[];
  items: SortCategoryItem[];
}

export interface RankItem {
  id: string;
  title: string;
  meta?: string;
}

export interface RankActivityData {
  items: RankItem[];
  correctOrder: string[];
  why: Record<string, string>;
  instruction: string;
}

export interface MatchRow {
  id: string;
  text: string;
  answer: string;
}

export interface MatchActivityData {
  rows: MatchRow[];
  pool: string[];
}

export interface CalculatorScenario {
  id: string;
  prompt: string;
  sle: number;
  aro: number;
  explanation: string;
}

export interface VendorProfile {
  name: string;
  encryption: string;
  auditReports: string;
  incidentNotification: string;
  subcontractors: string;
  geography: string;
  accessLevel: string;
  availability: string;
  dataHandling: string;
  rightToAudit: string;
  backups: string;
  riskiest: boolean;
  riskNote: string;
}

export interface RiskRegisterField {
  key: string;
  label: string;
  placeholder: string;
  sampleAnswer: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: BigQuestionId;
}

export interface CapstoneOption {
  text: string;
  points: number;
  feedback: string;
}

export interface CapstoneCategory {
  id: string;
  title: string;
  prompts: string[];
  options: CapstoneOption[];
}

export interface LightningQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type SectionKind =
  | "choice"
  | "sort"
  | "rank"
  | "match"
  | "calculator"
  | "vendor"
  | "register"
  | "info";

export interface SectionMeta {
  id: string;
  bigQuestion: BigQuestionId;
  number: string;
  title: string;
  activityLabel: string;
  kind: SectionKind;
}

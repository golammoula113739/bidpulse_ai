export type Role = 'Proposal Manager' | 'Reviewer' | 'Admin' | 'Viewer';

export type RequirementType = 'MANDATORY' | 'OPTIONAL';

export type RequirementStatus = 'MET' | 'PARTIAL' | 'GAP' | 'DISQUALIFIER';

export type RequirementCategory =
  | 'ELIGIBILITY'
  | 'TECHNICAL'
  | 'PAST_PERFORMANCE'
  | 'TIMELINE';

export type ReadinessDecision = 'GO' | 'CONDITIONAL' | 'NO-GO';

export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type PipelineStatus =
  | 'INTAKE'
  | 'DRAFTING'
  | 'IN_REVIEW'
  | 'APPROVED'
  | 'SUBMITTED';

export interface RFP {
  id: string;
  title: string;
  funder: string;
  region: string;
  jurisdiction: string;
  budgetLabel: string;
  budgetUsd: number;
  deadline: string;
  frameworkRef: string;
  summary: string;
  rawText: string;
  extractedAt?: string;
}

export interface EvidenceRecord {
  id: string;
  title: string;
  category: RequirementCategory;
  organization: string;
  verifiedDate: string;
  expiryDate: string;
  jurisdiction: string;
  keywords: string[];
  snippet: string;
  sourceDoc: string;
}

export interface DraftResult {
  draft: string;
  citedIds: string[];
  wordCount: number;
  confidence: ConfidenceLevel;
  fallbackUsed: boolean;
  generatedAt: string;
  schemaValid: boolean;
}

export interface Requirement {
  id: string;
  rfpId: string;
  sectionRef: string;
  text: string;
  type: RequirementType;
  category: RequirementCategory;
  weight: number;
  status: RequirementStatus;
  keywords: string[];
  matchedEvidenceIds: string[];
  evidenceNote?: string;
  draftResult?: DraftResult;
  humanApproved: boolean;
  approvedBy?: string;
  approvedAt?: string;
}

export interface ExtractedClauseSchema {
  sectionRef: string;
  text: string;
  type: RequirementType;
  weight: number;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: Role;
  action: string;
  target: string;
  rfpId?: string;
  details: string;
  schemaValid: boolean;
  fallbackUsed?: boolean;
  outcome: 'PASS' | 'WARNING' | 'FAIL';
}

export interface PipelineItem {
  id: string;
  rfpId: string;
  rfpTitle: string;
  funder: string;
  owner: string;
  status: PipelineStatus;
  dueDate: string;
  progress: number;
  lastUpdated: string;
  packetReady: boolean;
}

export interface AppSettings {
  goThreshold: number;
  strictCitations: boolean;
  dataResidency: 'BD (Dhaka)' | 'US (us-east-1)' | 'EU (Frankfurt)';
  retentionDays: number;
  privacyConsentAccepted: boolean;
  activeRole: Role;
}

export interface ReadinessBreakdown {
  score: number;
  rawScore: number;
  decision: ReadinessDecision;
  capApplied: boolean;
  unapprovedMandatoryDisqualifiers: Requirement[];
  categories: {
    key: RequirementCategory;
    label: string;
    weightPct: number;
    categoryScore: number;
    weightedContribution: number;
    count: number;
  }[];
}

export interface TestCaseResult {
  id: string;
  name: string;
  description: string;
  expected: string;
  actual: string;
  passed: boolean;
  executedAt: string;
}

export interface PersistedWorkspaceState {
  version: number;
  savedAt: number;
  selectedRfpId: string;
  rfps: RFP[];
  requirements: Requirement[];
  evidence: EvidenceRecord[];
  pipeline: PipelineItem[];
  auditLog: AuditEntry[];
  settings: AppSettings;
  tourDismissed: boolean;
}

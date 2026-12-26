import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  buildDefaultState,
  calculateReadinessScore,
  FALLBACK_MESSAGE,
  matchEvidenceForRequirement,
  runAgentAExtractor,
  runAgentBDrafter,
  runAISelfEvalSuite,
  SESSION_TTL_MS,
  STORAGE_KEY,
} from '../data';
import type {
  AppSettings,
  AuditEntry,
  EvidenceRecord,
  PersistedWorkspaceState,
  PipelineItem,
  PipelineStatus,
  ReadinessBreakdown,
  Requirement,
  RequirementCategory,
  RequirementStatus,
  RFP,
  Role,
  TestCaseResult,
} from '../types';

function safeLoadState(): PersistedWorkspaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedWorkspaceState>;
    if (
      !parsed ||
      typeof parsed.savedAt !== 'number' ||
      Date.now() - parsed.savedAt > SESSION_TTL_MS ||
      !Array.isArray(parsed.rfps) ||
      !Array.isArray(parsed.requirements) ||
      !Array.isArray(parsed.evidence) ||
      !Array.isArray(parsed.pipeline) ||
      !Array.isArray(parsed.auditLog) ||
      !parsed.settings
    ) {
      window.localStorage.removeItem(STORAGE_KEY);
      return buildDefaultState();
    }
    return {
      ...buildDefaultState(),
      ...parsed,
      settings: {
        ...buildDefaultState().settings,
        ...parsed.settings,
      },
    } as PersistedWorkspaceState;
  } catch {
    return buildDefaultState();
  }
}

function safeSaveState(state: PersistedWorkspaceState): boolean {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, savedAt: Date.now() })
    );
    return true;
  } catch {
    return false;
  }
}

function safeRemoveState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage may be unavailable or blocked; ignore safely.
  }
}

function inferCategory(text: string): RequirementCategory {
  const lower = text.toLowerCase();
  if (
    lower.includes('ngoab') ||
    lower.includes('tax') ||
    lower.includes('audit') ||
    lower.includes('financial') ||
    lower.includes('gdpr') ||
    lower.includes('privacy') ||
    lower.includes('ads 303') ||
    lower.includes('cjis') ||
    lower.includes('permit') ||
    lower.includes('licensing') ||
    lower.includes('eligibility')
  ) {
    return 'ELIGIBILITY';
  }
  if (
    lower.includes('pilot') ||
    lower.includes('prior') ||
    lower.includes('proven') ||
    lower.includes('secondary schools') ||
    lower.includes('10,000 patients') ||
    lower.includes('documented proof')
  ) {
    return 'PAST_PERFORMANCE';
  }
  if (
    lower.includes('sla') ||
    lower.includes('days') ||
    lower.includes('rollout') ||
    lower.includes('mobilize') ||
    lower.includes('timeline') ||
    lower.includes('milestone') ||
    lower.includes('helpdesk')
  ) {
    return 'TIMELINE';
  }
  return 'TECHNICAL';
}

function makeAuditEntry(
  partial: Omit<AuditEntry, 'id' | 'timestamp'>
): AuditEntry {
  return {
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`,
    timestamp: new Date().toISOString(),
    ...partial,
  };
}

function getProgressForStatus(status: PipelineStatus): number {
  switch (status) {
    case 'INTAKE':
      return 25;
    case 'DRAFTING':
      return 50;
    case 'IN_REVIEW':
      return 70;
    case 'APPROVED':
      return 90;
    case 'SUBMITTED':
      return 100;
  }
}

interface AppContextValue {
  state: PersistedWorkspaceState;
  activeRfp: RFP;
  activeRequirements: Requirement[];
  readiness: ReadinessBreakdown;
  evalResults: TestCaseResult[];
  lastToast: string | null;
  dismissToast: () => void;
  selectRfp: (rfpId: string) => void;
  setActiveRole: (role: Role, reason?: string) => void;
  dismissTour: () => void;
  showTour: () => void;
  extractRequirements: (rfpId: string) => void;
  matchEvidence: (requirementId: string) => void;
  updateRequirementStatus: (
    requirementId: string,
    status: RequirementStatus
  ) => void;
  generateDraft: (requirementId: string) => void;
  approveRequirement: (requirementId: string) => void;
  updatePipelineItem: (
    pipelineId: string,
    updates: Partial<Pick<PipelineItem, 'owner' | 'status' | 'packetReady'>>
  ) => void;
  updateSettings: (updates: Partial<AppSettings>, logNote?: string) => void;
  runEvaluationSuite: () => TestCaseResult[];
  resetSyntheticData: () => void;
  deleteAllLocalData: () => void;
  exportPacketMarkdown: (rfpId: string) => string;
  exportPacketJson: (rfpId: string) => string;
  exportAllJson: () => string;
  getEvidenceById: (id: string) => EvidenceRecord | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedWorkspaceState>(() =>
    safeLoadState()
  );
  const [evalResults, setEvalResults] = useState<TestCaseResult[]>([]);
  const [lastToast, setLastToast] = useState<string | null>(null);

  useEffect(() => {
    safeSaveState(state);
  }, [state]);

  useEffect(() => {
    if (!lastToast) return;
    const timer = window.setTimeout(() => setLastToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [lastToast]);

  const activeRfp = useMemo(
    () => state.rfps.find((r) => r.id === state.selectedRfpId) || state.rfps[0],
    [state.rfps, state.selectedRfpId]
  );

  const activeRequirements = useMemo(
    () => state.requirements.filter((r) => r.rfpId === activeRfp.id),
    [state.requirements, activeRfp.id]
  );

  const readiness = useMemo(
    () =>
      calculateReadinessScore(activeRequirements, state.settings.goThreshold),
    [activeRequirements, state.settings.goThreshold]
  );

  const getEvidenceById = (id: string) =>
    state.evidence.find((e) => e.id === id);

  const notify = (msg: string) => setLastToast(msg);

  const selectRfp = (rfpId: string) => {
    setState((prev) => ({ ...prev, selectedRfpId: rfpId }));
  };

  const setActiveRole = (role: Role, reason?: string) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, activeRole: role },
      auditLog: [
        makeAuditEntry({
          actor: role,
          role,
          action: 'ROLE_SWITCH',
          target: 'Workspace Session',
          details: reason || `Switched active workspace role to ${role}.`,
          schemaValid: true,
          outcome: 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));
    notify(`Active role set to ${role}`);
  };

  const dismissTour = () => {
    setState((prev) => ({ ...prev, tourDismissed: true }));
  };

  const showTour = () => {
    setState((prev) => ({ ...prev, tourDismissed: false }));
  };

  const extractRequirements = (rfpId: string) => {
    const rfp = state.rfps.find((r) => r.id === rfpId);
    if (!rfp) return;

    const extraction = runAgentAExtractor(rfp.rawText);
    if (!extraction.schemaValid) {
      setState((prev) => ({
        ...prev,
        auditLog: [
          makeAuditEntry({
            actor: 'Agent A (Extractor)',
            role: prev.settings.activeRole,
            action: 'EXTRACTION_FALLBACK',
            target: rfp.title,
            rfpId: rfp.id,
            details: extraction.reason || 'Schema check failed during extraction.',
            schemaValid: false,
            fallbackUsed: true,
            outcome: 'FAIL',
          }),
          ...prev.auditLog,
        ],
      }));
      notify('Agent A validation failed — fallback logged to /audit.');
      return;
    }

    const existingForRfp = state.requirements.filter((r) => r.rfpId === rfp.id);
    const updatedReqs: Requirement[] = extraction.clauses.map((clause, idx) => {
      const prior = existingForRfp.find((e) => e.sectionRef === clause.sectionRef);
      if (prior) {
        return {
          ...prior,
          text: clause.text,
          type: clause.type,
        };
      }
      const matched = matchEvidenceForRequirement(
        { text: clause.text, keywords: clause.text.split(/\s+/) },
        state.evidence
      );
      return {
        id: `req-${rfp.id}-${idx + 1}`,
        rfpId: rfp.id,
        sectionRef: clause.sectionRef,
        text: clause.text,
        type: clause.type,
        category: inferCategory(clause.text),
        weight: clause.weight,
        status: matched.length > 0 ? 'MET' : 'GAP',
        keywords: clause.text
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, '')
          .split(/\s+/)
          .filter((w) => w.length > 3),
        matchedEvidenceIds: matched.map((m) => m.id),
        humanApproved: false,
      };
    });

    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      rfps: prev.rfps.map((item) =>
        item.id === rfp.id ? { ...item, extractedAt: now } : item
      ),
      requirements: [
        ...prev.requirements.filter((r) => r.rfpId !== rfp.id),
        ...updatedReqs,
      ],
      auditLog: [
        makeAuditEntry({
          actor: 'Agent A (Extractor)',
          role: prev.settings.activeRole,
          action: 'EXTRACT_REQUIREMENTS',
          target: rfp.title,
          rfpId: rfp.id,
          details: `Extracted ${updatedReqs.length} validated requirements (${updatedReqs.filter((u) => u.type === 'MANDATORY').length} mandatory, ${updatedReqs.filter((u) => u.type === 'OPTIONAL').length} optional).`,
          schemaValid: true,
          fallbackUsed: false,
          outcome: 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(`Extracted ${updatedReqs.length} requirements for ${rfp.title}`);
  };

  const matchEvidence = (requirementId: string) => {
    const req = state.requirements.find((r) => r.id === requirementId);
    if (!req) return;
    const rfp = state.rfps.find((r) => r.id === req.rfpId);
    const matched = matchEvidenceForRequirement(req, state.evidence);
    const matchedIds = matched.map((m) => m.id);
    const noMatch = matchedIds.length === 0;

    setState((prev) => ({
      ...prev,
      requirements: prev.requirements.map((item) =>
        item.id === requirementId
          ? {
              ...item,
              matchedEvidenceIds: matchedIds,
              evidenceNote: noMatch ? FALLBACK_MESSAGE : undefined,
            }
          : item
      ),
      auditLog: [
        makeAuditEntry({
          actor: 'Agent B (Matcher)',
          role: prev.settings.activeRole,
          action: noMatch ? 'EVIDENCE_FALLBACK' : 'EVIDENCE_MATCH',
          target: `${rfp?.title ?? req.rfpId} · ${req.sectionRef}`,
          rfpId: req.rfpId,
          details: noMatch
            ? `${FALLBACK_MESSAGE} Zero verified EV-* matches found.`
            : `Retrieved ${matchedIds.join(', ')} with verified source snippets.`,
          schemaValid: true,
          fallbackUsed: noMatch,
          outcome: noMatch ? 'WARNING' : 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(
      noMatch
        ? FALLBACK_MESSAGE
        : `Matched ${matchedIds.join(', ')} for ${req.sectionRef}`
    );
  };

  const updateRequirementStatus = (
    requirementId: string,
    status: RequirementStatus
  ) => {
    const req = state.requirements.find((r) => r.id === requirementId);
    if (!req) return;
    const rfp = state.rfps.find((r) => r.id === req.rfpId);

    setState((prev) => ({
      ...prev,
      requirements: prev.requirements.map((item) =>
        item.id === requirementId
          ? {
              ...item,
              status,
              humanApproved:
                status === 'DISQUALIFIER' && item.status !== 'DISQUALIFIER'
                  ? false
                  : item.humanApproved,
            }
          : item
      ),
      auditLog: [
        makeAuditEntry({
          actor: prev.settings.activeRole,
          role: prev.settings.activeRole,
          action: 'STATUS_CHANGE',
          target: `${rfp?.title ?? req.rfpId} · ${req.sectionRef}`,
          rfpId: req.rfpId,
          details: `Status changed from ${req.status} to ${status}.${
            status === 'DISQUALIFIER' && req.type === 'MANDATORY'
              ? ' Hard gate cap triggered until human approved.'
              : ''
          }`,
          schemaValid: true,
          outcome: status === 'DISQUALIFIER' ? 'WARNING' : 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(`${req.sectionRef} updated to ${status}`);
  };

  const generateDraft = (requirementId: string) => {
    const req = state.requirements.find((r) => r.id === requirementId);
    if (!req) return;
    const rfp = state.rfps.find((r) => r.id === req.rfpId);

    const draftResult = runAgentBDrafter(
      req,
      state.evidence,
      state.settings.strictCitations
    );

    setState((prev) => ({
      ...prev,
      requirements: prev.requirements.map((item) =>
        item.id === requirementId
          ? {
              ...item,
              draftResult,
              matchedEvidenceIds: draftResult.citedIds.length
                ? draftResult.citedIds
                : item.matchedEvidenceIds,
              evidenceNote: draftResult.fallbackUsed
                ? FALLBACK_MESSAGE
                : undefined,
            }
          : item
      ),
      auditLog: [
        makeAuditEntry({
          actor: 'Agent B (Drafter)',
          role: prev.settings.activeRole,
          action: draftResult.fallbackUsed ? 'DRAFT_FALLBACK' : 'DRAFT_GENERATED',
          target: `${rfp?.title ?? req.rfpId} · ${req.sectionRef}`,
          rfpId: req.rfpId,
          details: draftResult.fallbackUsed
            ? `${FALLBACK_MESSAGE} Draft fallback recorded (wordCount=${draftResult.wordCount}).`
            : `Generated ${draftResult.wordCount}-word draft citing ${draftResult.citedIds.join(', ')} (confidence=${draftResult.confidence}).`,
          schemaValid: draftResult.schemaValid,
          fallbackUsed: draftResult.fallbackUsed,
          outcome: draftResult.fallbackUsed ? 'WARNING' : 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(
      draftResult.fallbackUsed
        ? `Fallback activated on ${req.sectionRef}`
        : `Draft generated for ${req.sectionRef} (${draftResult.wordCount} words)`
    );
  };

  const approveRequirement = (requirementId: string) => {
    const req = state.requirements.find((r) => r.id === requirementId);
    if (!req) return;
    const rfp = state.rfps.find((r) => r.id === req.rfpId);
    const now = new Date().toISOString();

    setState((prev) => ({
      ...prev,
      requirements: prev.requirements.map((item) =>
        item.id === requirementId
          ? {
              ...item,
              humanApproved: true,
              approvedBy: prev.settings.activeRole,
              approvedAt: now,
            }
          : item
      ),
      auditLog: [
        makeAuditEntry({
          actor: prev.settings.activeRole,
          role: prev.settings.activeRole,
          action: 'HUMAN_APPROVAL',
          target: `${rfp?.title ?? req.rfpId} · ${req.sectionRef}`,
          rfpId: req.rfpId,
          details: `Marked HUMAN APPROVED by ${prev.settings.activeRole}.${
            req.type === 'MANDATORY' && req.status === 'DISQUALIFIER'
              ? ' Hard gate cap lifted.'
              : ''
          }`,
          schemaValid: true,
          fallbackUsed: false,
          outcome: 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(`${req.sectionRef} marked HUMAN APPROVED`);
  };

  const updatePipelineItem = (
    pipelineId: string,
    updates: Partial<Pick<PipelineItem, 'owner' | 'status' | 'packetReady'>>
  ) => {
    const item = state.pipeline.find((p) => p.id === pipelineId);
    if (!item) return;

    const nextStatus = updates.status ?? item.status;
    const nextProgress = updates.status
      ? getProgressForStatus(updates.status)
      : item.progress;
    const now = new Date().toISOString();

    setState((prev) => ({
      ...prev,
      pipeline: prev.pipeline.map((p) =>
        p.id === pipelineId
          ? {
              ...p,
              ...updates,
              progress: nextProgress,
              packetReady:
                updates.packetReady ??
                (nextStatus === 'APPROVED' || nextStatus === 'SUBMITTED'),
              lastUpdated: now,
            }
          : p
      ),
      auditLog: [
        makeAuditEntry({
          actor: prev.settings.activeRole,
          role: prev.settings.activeRole,
          action: 'PIPELINE_UPDATE',
          target: item.rfpTitle,
          rfpId: item.rfpId,
          details: `Pipeline updated: owner=${updates.owner ?? item.owner}, status=${nextStatus} (${nextProgress}%).`,
          schemaValid: true,
          outcome: 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(`Pipeline updated for ${item.rfpTitle}`);
  };

  const updateSettings = (updates: Partial<AppSettings>, logNote?: string) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
      auditLog: [
        makeAuditEntry({
          actor: prev.settings.activeRole,
          role: prev.settings.activeRole,
          action: 'GOVERNANCE_UPDATE',
          target: 'Admin Settings',
          details:
            logNote ||
            `Updated governance configuration: ${Object.entries(updates)
              .map(([k, v]) => `${k}=${String(v)}`)
              .join(', ')}.`,
          schemaValid: true,
          outcome: 'PASS',
        }),
        ...prev.auditLog,
      ],
    }));
    notify('Governance settings saved');
  };

  const runEvaluationSuite = (): TestCaseResult[] => {
    const results = runAISelfEvalSuite(
      state.rfps,
      state.evidence,
      state.settings.goThreshold
    );
    setEvalResults(results);
    const passedCount = results.filter((r) => r.passed).length;

    setState((prev) => ({
      ...prev,
      auditLog: [
        makeAuditEntry({
          actor: 'AI Eval Harness',
          role: prev.settings.activeRole,
          action: 'SELF_EVAL_RUN',
          target: '6-Case AI Evaluation Suite',
          details: `Executed 6 deterministic checks: ${passedCount}/6 passed (threshold=${prev.settings.goThreshold}).`,
          schemaValid: passedCount === results.length,
          outcome: passedCount === results.length ? 'PASS' : 'FAIL',
        }),
        ...prev.auditLog,
      ],
    }));

    notify(`AI Eval Suite complete: ${passedCount}/${results.length} passed`);
    return results;
  };

  const resetSyntheticData = () => {
    safeRemoveState();
    const defaults = buildDefaultState();
    const resetAudit = makeAuditEntry({
      actor: state.settings.activeRole,
      role: state.settings.activeRole,
      action: 'DATA_RESET',
      target: 'Entire Workspace',
      details: 'Reset all synthetic RFPs, requirements, pipeline, and governance settings to defaults.',
      schemaValid: true,
      outcome: 'WARNING',
    });
    setState({
      ...defaults,
      auditLog: [resetAudit, ...defaults.auditLog],
    });
    setEvalResults([]);
    notify('Synthetic workspace data restored to defaults');
  };

  const deleteAllLocalData = () => {
    safeRemoveState();
    const fresh = buildDefaultState();
    setState({
      ...fresh,
      settings: { ...fresh.settings, privacyConsentAccepted: false },
      auditLog: [
        makeAuditEntry({
          actor: state.settings.activeRole,
          role: state.settings.activeRole,
          action: 'LOCAL_DATA_DELETED',
          target: 'Browser Storage (localStorage)',
          details: 'User executed one-click workspace deletion and cleared persisted browser records.',
          schemaValid: true,
          outcome: 'WARNING',
        }),
      ],
    });
    setEvalResults([]);
    notify('Persisted browser data deleted');
  };

  const exportPacketMarkdown = (rfpId: string): string => {
    const rfp = state.rfps.find((r) => r.id === rfpId) || activeRfp;
    const reqs = state.requirements.filter((r) => r.rfpId === rfp.id);
    const score = calculateReadinessScore(reqs, state.settings.goThreshold);

    const lines = [
      `# BidPulse AI — Submission Packet`,
      ``,
      `- **RFP:** ${rfp.title}`,
      `- **Funder:** ${rfp.funder} (${rfp.region})`,
      `- **Framework:** ${rfp.frameworkRef}`,
      `- **Budget:** ${rfp.budgetLabel} | **Deadline:** ${rfp.deadline}`,
      `- **Readiness Score:** ${score.score}/100 (${score.decision})${score.capApplied ? ' — CAPPED AT 49 DUE TO UNAPPROVED DISQUALIFIER' : ''}`,
      `- **Go Threshold:** ${state.settings.goThreshold}`,
      ``,
      `## Compliance Matrix & Drafts`,
      ``,
      ...reqs.map((r) => {
        const draftText = r.draftResult ? r.draftResult.draft : '_No draft generated yet._';
        const cites = r.matchedEvidenceIds.length
          ? r.matchedEvidenceIds.join(', ')
          : 'None';
        return [
          `### ${r.sectionRef} (${r.type} · ${r.category} · Weight ${r.weight})`,
          `- **Requirement:** ${r.text}`,
          `- **Status:** ${r.status}${r.humanApproved ? ` (HUMAN APPROVED by ${r.approvedBy})` : ''}`,
          `- **Evidence IDs:** ${cites}`,
          `- **Draft Response:** ${draftText}`,
          ``,
        ].join('\n');
      }),
    ];
    return lines.join('\n');
  };

  const exportPacketJson = (rfpId: string): string => {
    const rfp = state.rfps.find((r) => r.id === rfpId) || activeRfp;
    const reqs = state.requirements.filter((r) => r.rfpId === rfp.id);
    const score = calculateReadinessScore(reqs, state.settings.goThreshold);
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        rfp,
        readiness: score,
        requirements: reqs,
        evidenceRefs: state.evidence.filter((ev) =>
          reqs.some((r) => r.matchedEvidenceIds.includes(ev.id))
        ),
      },
      null,
      2
    );
  };

  const exportAllJson = (): string => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: 'BidPulse AI',
        ...state,
      },
      null,
      2
    );
  };

  const value: AppContextValue = {
    state,
    activeRfp,
    activeRequirements,
    readiness,
    evalResults,
    lastToast,
    dismissToast: () => setLastToast(null),
    selectRfp,
    setActiveRole,
    dismissTour,
    showTour,
    extractRequirements,
    matchEvidence,
    updateRequirementStatus,
    generateDraft,
    approveRequirement,
    updatePipelineItem,
    updateSettings,
    runEvaluationSuite,
    resetSyntheticData,
    deleteAllLocalData,
    exportPacketMarkdown,
    exportPacketJson,
    exportAllJson,
    getEvidenceById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

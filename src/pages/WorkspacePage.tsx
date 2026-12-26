import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  FileSearch,
  FileText,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FALLBACK_MESSAGE } from '../data';
import { getToneForStatus, StatusPill } from '../components/StatusPill';
import type { PipelineStatus, RequirementStatus } from '../types';

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const OWNER_OPTIONS = [
  'Unassigned',
  'Nadia Rahman',
  'Tariq Hasan',
  'Farhana Kabir',
  'Mahmudul Islam',
];

const PIPELINE_STATUS_OPTIONS: PipelineStatus[] = [
  'INTAKE',
  'DRAFTING',
  'IN_REVIEW',
  'APPROVED',
  'SUBMITTED',
];

const REQ_STATUS_OPTIONS: RequirementStatus[] = [
  'MET',
  'PARTIAL',
  'GAP',
  'DISQUALIFIER',
];

export function WorkspacePage() {
  const {
    state,
    activeRfp,
    activeRequirements,
    readiness,
    selectRfp,
    dismissTour,
    extractRequirements,
    matchEvidence,
    updateRequirementStatus,
    generateDraft,
    approveRequirement,
    updatePipelineItem,
    exportPacketMarkdown,
    exportPacketJson,
    getEvidenceById,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'requirements' | 'pipeline'>(
    'requirements'
  );

  const handleExportMd = () => {
    const md = exportPacketMarkdown(activeRfp.id);
    triggerDownload(`${activeRfp.id}-packet.md`, md, 'text/markdown;charset=utf-8');
  };

  const handleExportJson = () => {
    const json = exportPacketJson(activeRfp.id);
    triggerDownload(
      `${activeRfp.id}-packet.json`,
      json,
      'application/json;charset=utf-8'
    );
  };

  const decisionTone = getToneForStatus(readiness.decision);

  return (
    <div className="space-y-6">
      {/* Dismissible Demo User Tour Banner */}
      {!state.tourDismissed && (
        <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-blue-950">
            <span className="font-semibold">Quick Tour ({state.settings.activeRole}):</span>{' '}
            1) Click <strong>Extract Requirements</strong> to run Agent A, 2) test{' '}
            <strong>Match Evidence</strong> or <strong>Generate Draft</strong> on any row, 3) toggle a mandatory row to{' '}
            <strong>DISQUALIFIER</strong> or click <strong>Approve Draft</strong> to watch the 49-point cap engage or lift.
          </div>
          <button
            type="button"
            onClick={dismissTour}
            className="inline-flex items-center gap-1 self-start rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-900 hover:bg-blue-100 sm:self-center shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dismiss</span>
          </button>
        </div>
      )}

      {/* Step 1: RFP Selector + Extract + Export */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-500">
              Step 1 · Select RFP &amp; Extract Compliance Clauses
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label htmlFor="rfp-select" className="sr-only">
                Select RFP
              </label>
              <select
                id="rfp-select"
                value={activeRfp.id}
                onChange={(e) => selectRfp(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 sm:max-w-md"
              >
                {state.rfps.map((rfp) => (
                  <option key={rfp.id} value={rfp.id}>
                    {rfp.title} ({rfp.region}, {rfp.budgetLabel})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => extractRequirements(activeRfp.id)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                <FileSearch className="h-4 w-4" aria-hidden="true" />
                <span>Extract Requirements</span>
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">{activeRfp.summary}</p>
            <p className="mt-2 text-xs text-slate-500">
              {activeRfp.funder} · {activeRfp.frameworkRef} · Deadline {activeRfp.deadline}
              {activeRfp.extractedAt
                ? ` · Last extracted ${new Date(activeRfp.extractedAt).toLocaleTimeString()}`
                : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportMd}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export MD</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </section>

      {/* Rose Hard Gate Warning Banner */}
      {readiness.capApplied && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 text-rose-700 shrink-0" aria-hidden="true" />
            <div className="text-sm text-rose-950">
              <p className="font-semibold">
                Hard Gate Active: Readiness Score capped at 49 (NO-GO)
              </p>
              <p className="mt-0.5 text-rose-800">
                {readiness.unapprovedMandatoryDisqualifiers.length} unapproved mandatory{' '}
                DISQUALIFIER clause(s):{' '}
                <span className="font-mono font-semibold">
                  {readiness.unapprovedMandatoryDisqualifiers
                    .map((r) => r.sectionRef)
                    .join(', ')}
                </span>
                . Raw weighted score is <span className="tabular-nums font-semibold">{readiness.rawScore}</span>. Approve the row below after legal/SME review to lift the cap.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Live Readiness Score Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4 lg:border-r lg:border-slate-200 lg:pr-6">
            <p className="text-xs font-semibold text-slate-500">
              Step 2 · Live Readiness Score
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-slate-900 tabular-nums">
                {readiness.score}
              </span>
              <span className="text-sm font-medium text-slate-500 tabular-nums">/ 100</span>
              <StatusPill label={readiness.decision} tone={decisionTone} />
            </div>
            <p className="mt-2 text-xs text-slate-600 tabular-nums">
              {readiness.capApplied
                ? `Raw score ${readiness.rawScore} (capped at 49)`
                : `Go threshold: >= ${state.settings.goThreshold} · Conditional: 50–${state.settings.goThreshold - 1}`}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Adjust threshold in{' '}
              <Link to="/admin" className="font-semibold text-blue-700 hover:underline">
                /admin
              </Link>{' '}
              or verify rules in{' '}
              <Link to="/audit" className="font-semibold text-blue-700 hover:underline">
                /audit
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {readiness.categories.map((cat) => (
              <div key={cat.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    {cat.label}{' '}
                    <span className="font-normal text-slate-500">({cat.weightPct}%)</span>
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {cat.weightedContribution} / {cat.weightPct}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      cat.categoryScore >= 75
                        ? 'bg-emerald-600'
                        : cat.categoryScore >= 50
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                    }`}
                    style={{ width: `${cat.categoryScore}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  {cat.count} clause(s) · Category fit {cat.categoryScore}%
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step 3: Tabs for Requirements/Drafts & Submission Pipeline */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 bg-slate-50">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('requirements')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'requirements'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Requirements &amp; Drafts ({activeRequirements.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pipeline')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'pipeline'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Submission Pipeline ({state.pipeline.length})
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Step 3 · Verify evidence, draft &lt;=150 words, approve gate &amp; track pipeline
          </p>
        </div>

        {activeTab === 'requirements' ? (
          <div className="divide-y divide-slate-200">
            {activeRequirements.map((req) => {
              const matchedEvidence = req.matchedEvidenceIds
                .map((id) => getEvidenceById(id))
                .filter((ev): ev is NonNullable<typeof ev> => Boolean(ev));
              const needsApproval =
                !req.humanApproved &&
                (req.status === 'DISQUALIFIER' ||
                  req.status === 'GAP' ||
                  req.status === 'PARTIAL' ||
                  Boolean(req.draftResult));

              return (
                <article key={req.id} className="p-5 sm:p-6 hover:bg-slate-50/50 transition-colors">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        <span className="font-mono font-semibold text-slate-900">
                          {req.sectionRef}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-700">{req.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{req.category.replace('_', ' ')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Weight {req.weight}</span>
                        <StatusPill label={req.status} tone={getToneForStatus(req.status)} />
                        {req.humanApproved && (
                          <StatusPill label="HUMAN APPROVED" tone="emerald" />
                        )}
                      </div>

                      <p className="text-sm font-medium leading-6 text-slate-900">
                        {req.text}
                      </p>

                      {/* Matched Evidence Snippets or Zero-Hallucination Fallback */}
                      {matchedEvidence.length > 0 ? (
                        <div className="mt-2 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
                          {matchedEvidence.map((ev) => (
                            <div key={ev.id} className="text-xs leading-5 text-slate-700">
                              <span className="font-mono font-semibold text-blue-800">
                                {ev.id}
                              </span>{' '}
                              <span className="font-semibold text-slate-900">{ev.title}</span> —{' '}
                              {ev.snippet}{' '}
                              <span className="text-slate-500">({ev.sourceDoc})</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        req.evidenceNote && (
                          <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
                            {req.evidenceNote}
                          </div>
                        )
                      )}

                      {/* Generated Draft Box */}
                      {req.draftResult && (
                        <div
                          className={`mt-3 rounded-lg border p-4 ${
                            req.draftResult.fallbackUsed
                              ? 'border-amber-200 bg-amber-50'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-slate-900">
                              Agent B Draft Response
                            </span>
                            <div className="flex flex-wrap items-center gap-2 text-slate-600 tabular-nums">
                              <span>{req.draftResult.wordCount} / 150 words</span>
                              <span aria-hidden="true">·</span>
                              <StatusPill
                                label={`Confidence: ${req.draftResult.confidence}`}
                                tone={getToneForStatus(req.draftResult.confidence)}
                                showIcon={false}
                              />
                              {req.draftResult.fallbackUsed && (
                                <StatusPill label="Fallback Active" tone="amber" showIcon={false} />
                              )}
                            </div>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-slate-800">
                            {req.draftResult.draft}
                          </p>
                          <p className="mt-2 text-xs text-slate-500">
                            Citations:{' '}
                            <span className="font-mono font-medium text-slate-700">
                              {req.draftResult.citedIds.length > 0
                                ? req.draftResult.citedIds.join(', ')
                                : FALLBACK_MESSAGE}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Interactive Controls Column */}
                    <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:w-52 shrink-0">
                      <label htmlFor={`status-${req.id}`} className="sr-only">
                        Change status for {req.sectionRef}
                      </label>
                      <select
                        id={`status-${req.id}`}
                        value={req.status}
                        onChange={(e) =>
                          updateRequirementStatus(
                            req.id,
                            e.target.value as RequirementStatus
                          )
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                      >
                        {REQ_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            Status: {st}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => matchEvidence(req.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                      >
                        <FileText className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                        <span>Match Evidence</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => generateDraft(req.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Generate Draft</span>
                      </button>

                      {needsApproval && (
                        <button
                          type="button"
                          onClick={() => approveRequirement(req.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Approve Draft</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3">RFP Opportunity</th>
                  <th className="px-5 py-3">Owner</th>
                  <th className="px-5 py-3">Stage</th>
                  <th className="px-5 py-3">Progress</th>
                  <th className="px-5 py-3">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {state.pipeline.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{item.rfpTitle}</p>
                      <p className="text-xs text-slate-500">{item.funder}</p>
                    </td>
                    <td className="px-5 py-4">
                      <label htmlFor={`owner-${item.id}`} className="sr-only">
                        Owner for {item.rfpTitle}
                      </label>
                      <select
                        id={`owner-${item.id}`}
                        value={item.owner}
                        onChange={(e) =>
                          updatePipelineItem(item.id, { owner: e.target.value })
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800"
                      >
                        {OWNER_OPTIONS.map((owner) => (
                          <option key={owner} value={owner}>
                            {owner}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <label htmlFor={`stage-${item.id}`} className="sr-only">
                        Pipeline stage for {item.rfpTitle}
                      </label>
                      <select
                        id={`stage-${item.id}`}
                        value={item.status}
                        onChange={(e) =>
                          updatePipelineItem(item.id, {
                            status: e.target.value as PipelineStatus,
                          })
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800"
                      >
                        {PIPELINE_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 min-w-[180px]">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <StatusPill
                          label={item.status.replace('_', ' ')}
                          tone={getToneForStatus(item.status)}
                          showIcon={false}
                        />
                        <span className="font-mono font-semibold text-slate-700 tabular-nums">
                          {item.progress}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-200 ${
                            item.progress >= 90
                              ? 'bg-emerald-600'
                              : item.progress >= 50
                              ? 'bg-blue-700'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {item.dueDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

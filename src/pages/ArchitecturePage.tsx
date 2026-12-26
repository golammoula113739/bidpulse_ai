import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Context',
    subtitle: 'Read-only Inputs',
    description:
      'Ingests synthetic RFP clauses and the 10-record EV-* evidence library (EV-101 to EV-110). Zero personal data, zero API keys.',
    artifact: 'RFP.rawText + EvidenceRecord[]',
  },
  {
    step: '02',
    title: 'Agent Harness',
    subtitle: 'Agent A & Agent B',
    description:
      'Agent A extracts up to 20 structured clauses. Agent B matches verified EV-* evidence and generates <=150-word drafts deterministically.',
    artifact: 'ExtractedClauseSchema[] + DraftResult',
  },
  {
    step: '03',
    title: 'Schema Check',
    subtitle: 'Validation & Fallback',
    description:
      'Validates JSON keys, word count <=150, and real EV-* IDs. Missing matches emit exact fallback message and set fallbackUsed: true.',
    artifact: 'schemaValid: boolean',
  },
  {
    step: '04',
    title: 'Human Gate',
    subtitle: 'Hard Cap & Approval',
    description:
      'Unapproved mandatory DISQUALIFIER rows cap Readiness Score at 49 (NO-GO). Named reviewer approval lifts the gate transparently.',
    artifact: 'humanApproved: true',
  },
  {
    step: '05',
    title: 'Audit Log',
    subtitle: 'Traceable History',
    description:
      'Every extraction, fallback, status change, approval, threshold update, and 6-case eval run writes to browser-persisted audit history.',
    artifact: 'AuditEntry[] (30d TTL)',
  },
];

export function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          System &amp; AI Harness Architecture
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Deterministic 5-stage client-side loop enforcing schema safety, zero hallucination, and mandatory human sign-off.
        </p>
      </div>

      {/* Horizontal Visual Flow */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold text-slate-500">
          Core Execution Pipeline
        </p>
        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-5">
          {PIPELINE_STAGES.map((stage, idx) => (
            <div key={stage.step} className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blue-800">
                    {stage.step}
                  </span>
                  {idx < PIPELINE_STAGES.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-slate-400 xl:block" aria-hidden="true" />
                  )}
                </div>
                <h2 className="mt-2 font-display text-base font-bold text-slate-900">
                  {stage.title}
                </h2>
                <p className="text-xs font-medium text-slate-500">{stage.subtitle}</p>
                <p className="mt-2.5 text-xs leading-5 text-slate-700">
                  {stage.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-200 pt-2.5 font-mono text-[11px] text-slate-600 break-words">
                {stage.artifact}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Loop Engineering & Agents */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Agent Boundaries
          </h2>
          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-3 first:pt-0">
              <p className="font-semibold text-slate-900">Agent A — Deterministic Extractor</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Read-only RFP text input → JSON array of <code className="font-mono">{'{sectionRef, text, type, weight}'}</code> capped at 20 rows. Fails safely with <code className="font-mono">schemaValid: false</code> logged to <code className="font-mono">/audit</code> if validation fails.
              </p>
            </div>
            <div className="py-3 last:pb-0">
              <p className="font-semibold text-slate-900">Agent B — Evidence Matcher &amp; Drafter</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Read-only lookup against <code className="font-mono">EvidenceRecord[]</code> → <code className="font-mono">{'{draft, citedIds[], wordCount, confidence, fallbackUsed}'}</code> capped at 150 words. Zero evidence returns exact safe SME fallback string.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Hosting &amp; Static Portability
          </h2>
          <p className="text-sm leading-6 text-slate-600">
            Built with React, Vite, TypeScript, Tailwind CSS, and <code className="font-mono text-xs">HashRouter</code>. Every route resolves cleanly on GitHub Pages, Netlify, Vercel, or any static file server without backend rewrites or environment secrets.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/app"
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Inspect Live Workspace
            </Link>
            <Link
              to="/audit"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Run 6-Case Eval Suite
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

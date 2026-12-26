import { useState } from 'react';
import { FlaskConical, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getToneForStatus, StatusPill } from '../components/StatusPill';

export function AuditPage() {
  const { state, evalResults, runEvaluationSuite } = useApp();
  const [filterOutcome, setFilterOutcome] = useState<'ALL' | 'PASS' | 'WARNING' | 'FAIL'>('ALL');

  const filteredLogs =
    filterOutcome === 'ALL'
      ? state.auditLog
      : state.auditLog.filter((entry) => entry.outcome === filterOutcome);

  const passedCount = evalResults.filter((r) => r.passed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Audit Trail &amp; AI Self-Evaluation
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Immutable-style client action history paired with a 6-case deterministic AI harness test runner.
          </p>
        </div>

        <button
          type="button"
          onClick={runEvaluationSuite}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
        >
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
          <span>Run AI Test Suite (6 Cases)</span>
        </button>
      </div>

      {/* 6-Case AI Evaluation Suite Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              In-Product AI Evaluation Harness
            </h2>
            <p className="text-xs text-slate-600">
              Verifies score capping, zero-hallucination fallback, word limits, valid citations, Agent A schema, and threshold sync.
            </p>
          </div>
          {evalResults.length > 0 && (
            <StatusPill
              label={`${passedCount} / ${evalResults.length} PASSED`}
              tone={passedCount === evalResults.length ? 'emerald' : 'rose'}
            />
          )}
        </div>

        {evalResults.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-medium text-slate-700">
              No evaluation run executed in this view yet.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Click <strong>Run AI Test Suite (6 Cases)</strong> above to execute all 6 deterministic checks live.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-5 py-3">Case</th>
                  <th className="px-5 py-3">Expected</th>
                  <th className="px-5 py-3">Actual</th>
                  <th className="px-5 py-3">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {evalResults.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-xs font-semibold text-blue-800">
                        {res.id}
                      </span>
                      <p className="font-semibold text-slate-900">{res.name}</p>
                      <p className="text-xs text-slate-500">{res.description}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                      {res.expected}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                      {res.actual}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusPill
                        label={res.passed ? 'PASS' : 'FAIL'}
                        tone={res.passed ? 'emerald' : 'rose'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Responsible AI Note */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 text-slate-700 shrink-0" aria-hidden="true" />
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Responsible AI &amp; Governance Note
            </h2>
            <div className="grid grid-cols-1 gap-4 text-sm text-slate-700 md:grid-cols-3">
              <div>
                <h3 className="font-semibold text-slate-900">Funder-Neutral Bias Check</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Scoring applies identical weights (40% Eligibility, 30% Technical, 20% Past Performance, 10% Timeline) across UNDP, World Bank, USAID, and municipal tenders with zero preference by region or funder size.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Explainability via EV-* Citations</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Every generated draft links back to verifiable evidence IDs (`EV-101`–`EV-110`) and source documents. Missing matches fail safely to manual SME input instead of fabricating credentials.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Known Limits</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  This static deployment uses synthetic demo data and deterministic client-side agents. Mandatory human legal and procurement review is required before submitting any real-world tender or grant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Audit Trail */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Live Audit Trail ({filteredLogs.length})
          </h2>
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(['ALL', 'PASS', 'WARNING', 'FAIL'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFilterOutcome(level)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  filterOutcome === level
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Timestamp</th>
                <th className="px-5 py-3">Actor / Role</th>
                <th className="px-5 py-3">Action &amp; Target</th>
                <th className="px-5 py-3">Details</th>
                <th className="px-5 py-3">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-500">
                    No audit entries match the selected filter.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <p className="font-semibold text-slate-900">{entry.actor}</p>
                      <p className="text-slate-500">{entry.role}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs">
                      <p className="font-mono font-semibold text-slate-800">{entry.action}</p>
                      <p className="text-slate-500">{entry.target}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs leading-5 text-slate-700 max-w-md">
                      {entry.details}
                      {!entry.schemaValid && (
                        <span className="ml-1 font-mono font-semibold text-rose-700">
                          [schemaValid: false]
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusPill label={entry.outcome} tone={getToneForStatus(entry.outcome)} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

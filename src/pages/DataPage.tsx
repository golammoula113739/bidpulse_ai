import { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusPill } from '../components/StatusPill';

export function DataPage() {
  const { state, deleteAllLocalData, updateSettings } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const sampleLineageReq = state.requirements.find(
    (r) => r.matchedEvidenceIds.length > 0
  );
  const sampleRfp = state.rfps.find((r) => r.id === sampleLineageReq?.rfpId);
  const sampleEv = state.evidence.find(
    (e) => e.id === sampleLineageReq?.matchedEvidenceIds[0]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Data Model, Lineage &amp; Retention Policy
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Transparent client-side record counts, source lineage from RFP clause to EV-* citation, 30-day retention, and one-click deletion.
        </p>
      </div>

      {/* Live Entity Counts */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Synthetic RFPs</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {state.rfps.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">UNDP, World Bank, USAID, Austin</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Requirements</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {state.requirements.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">8 clauses mapped per RFP</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Evidence Records</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {state.evidence.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">EV-101 through EV-110</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">Audit Entries</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {state.auditLog.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">Persisted in browser (30d TTL)</p>
        </div>
      </div>

      {/* Source Lineage */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Verified Source Lineage
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Every compliance decision traces directly from raw RFP text through extracted schema to verified evidence files.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">1. Synthetic RFP Source</p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {sampleRfp?.title ?? 'UNDP Digital Health Grant 2026'}
            </p>
            <p className="mt-1 text-xs text-slate-600">{sampleRfp?.frameworkRef}</p>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-xs font-semibold text-slate-500">2. Extracted Row</p>
              <p className="mt-1 font-mono text-xs font-semibold text-blue-800">
                {sampleLineageReq?.sectionRef} · {sampleLineageReq?.type}
              </p>
              <p className="mt-1 text-xs text-slate-700">{sampleLineageReq?.text}</p>
            </div>
            <ArrowRight className="mt-2 hidden h-4 w-4 text-slate-400 md:block self-end" aria-hidden="true" />
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">3. EV-* Citation</p>
            <p className="mt-1 font-mono text-xs font-semibold text-emerald-800">
              {sampleEv?.id} · {sampleEv?.sourceDoc}
            </p>
            <p className="mt-1 text-xs text-slate-700">{sampleEv?.snippet}</p>
          </div>
        </div>
      </section>

      {/* Evidence Library Reference Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Verified Evidence Library (EV-101 to EV-110)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">ID</th>
                <th className="px-5 py-3">Title &amp; Source Document</th>
                <th className="px-5 py-3">Jurisdiction</th>
                <th className="px-5 py-3">Verified / Expiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {state.evidence.map((ev) => (
                <tr key={ev.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-blue-800 whitespace-nowrap">
                    {ev.id}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900">{ev.title}</p>
                    <p className="text-xs text-slate-500">{ev.sourceDoc}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-700">{ev.jurisdiction}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    {ev.verifiedDate} → {ev.expiryDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Retention, Residency, Consent & One-Click Deletion */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Retention &amp; Residency
          </h2>
          <p className="text-sm text-slate-600">
            Workspace edits persist strictly in browser <code className="font-mono text-xs">localStorage</code> for a maximum of <strong>{state.settings.retentionDays} days</strong> before automatic expiry. No personal data, credentials, or API keys are ever stored.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <StatusPill label="BD (Dhaka)" tone={state.settings.dataResidency === 'BD (Dhaka)' ? 'blue' : 'slate'} showIcon={false} />
            <StatusPill label="US (us-east-1)" tone={state.settings.dataResidency === 'US (us-east-1)' ? 'blue' : 'slate'} showIcon={false} />
            <StatusPill label="EU (Frankfurt)" tone={state.settings.dataResidency === 'EU (Frankfurt)' ? 'blue' : 'slate'} showIcon={false} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Consent &amp; One-Click Deletion
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Synthetic demo consent status:{' '}
                <strong>{state.settings.privacyConsentAccepted ? 'Accepted' : 'Withdrawn'}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  privacyConsentAccepted: !state.settings.privacyConsentAccepted,
                })
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              {state.settings.privacyConsentAccepted ? 'Withdraw' : 'Accept'}
            </button>
          </div>

          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-800 transition-colors"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Delete All Local Workspace Data</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  deleteAllLocalData();
                  setConfirmDelete(false);
                }}
                className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
              >
                Confirm Deletion
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

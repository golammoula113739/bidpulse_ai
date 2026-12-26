import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusPill } from '../components/StatusPill';
import type { Role } from '../types';

const ROLES: Role[] = ['Proposal Manager', 'Reviewer', 'Admin', 'Viewer'];
const RESIDENCIES = ['BD (Dhaka)', 'US (us-east-1)', 'EU (Frankfurt)'] as const;

export function AdminPage() {
  const {
    state,
    readiness,
    updateSettings,
    setActiveRole,
    exportAllJson,
    resetSyntheticData,
  } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExportAll = () => {
    const content = exportAllJson();
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bidpulse-ai-workspace-export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetSyntheticData();
    setConfirmReset(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Admin Governance &amp; Controls
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Configure live readiness decision bands, citation enforcement, active workspace role, and synthetic data lifecycle.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusPill label={`Active Role: ${state.settings.activeRole}`} tone="blue" showIcon={false} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Go-Score Threshold Slider */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              GO Score Threshold
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Applies immediately to all RFPs inside{' '}
            <Link to="/app" className="font-semibold text-blue-700 hover:underline">
              /app
            </Link>
            . Scores at or above the threshold receive <strong>GO</strong>; scores between 50 and threshold−1 receive <strong>CONDITIONAL</strong>; below 50 or unapproved mandatory disqualifiers receive <strong>NO-GO</strong>.
          </p>

          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="go-threshold-slider" className="text-sm font-semibold text-slate-800">
                Threshold (60–90)
              </label>
              <span className="font-mono text-2xl font-bold text-blue-800 tabular-nums">
                {state.settings.goThreshold}
              </span>
            </div>
            <input
              id="go-threshold-slider"
              type="range"
              min={60}
              max={90}
              step={1}
              value={state.settings.goThreshold}
              onChange={(e) =>
                updateSettings(
                  { goThreshold: Number(e.target.value) },
                  `Changed Go-score threshold to ${e.target.value}.`
                )
              }
              className="w-full accent-blue-700"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
              <span>60 (Relaxed)</span>
              <span>75 (Default)</span>
              <span>90 (Strict)</span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
            Active RFP live preview:{' '}
            <strong className="tabular-nums">{readiness.score}/100</strong> →{' '}
            <strong className="text-slate-900">{readiness.decision}</strong>
            {readiness.capApplied ? ' (capped at 49 due to unapproved mandatory disqualifier)' : ''}
          </div>
        </section>

        {/* Role Switcher & Strict Citation Policy */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Active Role &amp; Citation Rules
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Switch demo perspectives without a login wall to inspect permissions and governance records.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-role-select" className="text-xs font-semibold text-slate-700">
              Workspace Role
            </label>
            <select
              id="admin-role-select"
              value={state.settings.activeRole}
              onChange={(e) => setActiveRole(e.target.value as Role)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900"
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Strict EV-* Citation Enforcement
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Forces Agent B to trigger zero-hallucination fallback whenever no verified EV-* record matches.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={state.settings.strictCitations}
              onClick={() =>
                updateSettings(
                  { strictCitations: !state.settings.strictCitations },
                  `Toggled strict citation mode to ${!state.settings.strictCitations}.`
                )
              }
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                state.settings.strictCitations ? 'bg-blue-700' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  state.settings.strictCitations ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-2">
            <label htmlFor="residency-select" className="text-xs font-semibold text-slate-700">
              Data Residency Preference (Synthetic Label)
            </label>
            <select
              id="residency-select"
              value={state.settings.dataResidency}
              onChange={(e) =>
                updateSettings({
                  dataResidency: e.target.value as (typeof RESIDENCIES)[number],
                })
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900"
            >
              {RESIDENCIES.map((res) => (
                <option key={res} value={res}>
                  {res}
                </option>
              ))}
            </select>
          </div>
        </section>
      </div>

      {/* Export & Reset Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Workspace Backup &amp; Reset
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Export the entire client-side state as JSON or restore all synthetic RFPs, requirements, pipeline items, and settings to defaults.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExportAll}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export All JSON</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-800 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset Synthetic Data</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-800 whitespace-nowrap"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

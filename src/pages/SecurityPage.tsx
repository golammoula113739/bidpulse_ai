import { Lock, ShieldCheck } from 'lucide-react';
import { StatusPill } from '../components/StatusPill';

const RBAC_MATRIX = [
  {
    role: 'Proposal Manager',
    extract: 'Allowed',
    draft: 'Allowed',
    approve: 'Allowed (non-admin)',
    pipeline: 'Full Edit',
    governance: 'Read Only',
  },
  {
    role: 'Reviewer',
    extract: 'Read Only',
    draft: 'Read Only',
    approve: 'Allowed (Human Gate)',
    pipeline: 'Status Update',
    governance: 'Read Only',
  },
  {
    role: 'Admin',
    extract: 'Allowed',
    draft: 'Allowed',
    approve: 'Allowed (Override)',
    pipeline: 'Full Edit',
    governance: 'Full Control',
  },
  {
    role: 'Viewer',
    extract: 'Read Only',
    draft: 'Read Only',
    approve: 'Restricted',
    pipeline: 'Read Only',
    governance: 'Read Only',
  },
];

export function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Security, RBAC &amp; Privacy Controls
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Zero-secrets client-side security baseline enforcing strict input escaping, role boundaries, and transparent consent controls.
        </p>
      </div>

      {/* RBAC Matrix */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Role-Based Access Control (RBAC) Matrix
          </h2>
          <StatusPill label="4 Roles Configured" tone="emerald" />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">RFP Extract</th>
                <th className="px-5 py-3">Drafting</th>
                <th className="px-5 py-3">Human Approval Gate</th>
                <th className="px-5 py-3">Pipeline</th>
                <th className="px-5 py-3">Admin Governance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {RBAC_MATRIX.map((row) => (
                <tr key={row.role} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-semibold text-slate-900">{row.role}</td>
                  <td className="px-5 py-4 text-xs text-slate-700">{row.extract}</td>
                  <td className="px-5 py-4 text-xs text-slate-700">{row.draft}</td>
                  <td className="px-5 py-4 text-xs text-slate-700">{row.approve}</td>
                  <td className="px-5 py-4 text-xs text-slate-700">{row.pipeline}</td>
                  <td className="px-5 py-4 text-xs text-slate-700">{row.governance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hardening Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Input Sanitization &amp; Safe Rendering
            </h2>
          </div>
          <p className="text-sm leading-6 text-slate-600">
            All RFP text, extracted clauses, generated drafts, and audit entries render exclusively through escaped React JSX bindings. Zero use of <code className="font-mono text-xs">dangerouslySetInnerHTML</code>, raw DOM injection, or dynamic <code className="font-mono text-xs">eval()</code> exists anywhere in the codebase.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Zero-Secrets &amp; Safe Storage Policy
            </h2>
          </div>
          <p className="text-sm leading-6 text-slate-600">
            No API keys, passwords, OAuth tokens, or personally identifiable records are requested or persisted. Every <code className="font-mono text-xs">localStorage</code> read, write, and delete is wrapped in <code className="font-mono text-xs">try/catch</code> with a strict 30-day session expiry and one-click wipe on <code className="font-mono text-xs">/data</code>.
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Privacy &amp; Consent Posture
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 text-sm text-slate-600 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-900">No External Tracking</p>
            <p className="mt-1 text-xs leading-5">
              Zero third-party analytics pixels, backend telemetry collectors, or external database sync calls.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Export Portability</p>
            <p className="mt-1 text-xs leading-5">
              Users can export single RFP packets in Markdown/JSON from /app or full workspace backups from /admin.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Production Hardening Path</p>
            <p className="mt-1 text-xs leading-5">
              Enterprise deployments layer SSO/SAML, server-side RBAC enforcement, regional KMS encryption, and immutable WORM audit logs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

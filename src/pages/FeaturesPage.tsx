import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { StatusPill } from '../components/StatusPill';

const FEATURES = [
  {
    id: 'F1',
    name: 'RFP Intake & Extraction',
    where: '/app',
    action: 'Select "UNDP Digital Health Grant 2026" and click "Extract Requirements"',
    outcome: '8 mandatory/optional requirements with section IDs, weights, and status pills.',
    status: 'Ready',
  },
  {
    id: 'F2',
    name: 'Evidence Retrieval & Citations',
    where: '/app',
    action: 'Click "Match Evidence" on any requirement row',
    outcome:
      'Retrieved EV-* ID with snippet citation, or "No verified evidence found — manual SME input required."',
    status: 'Ready',
  },
  {
    id: 'F3',
    name: 'Live Readiness Scoring',
    where: '/app',
    action: 'Toggle a mandatory requirement between MET and DISQUALIFIER',
    outcome:
      'Score recalculates live (caps at 49 if unapproved disqualifier) & updates GO/CONDITIONAL/NO-GO badge.',
    status: 'Ready',
  },
  {
    id: 'F4',
    name: 'AI Proposal Draft Generator',
    where: '/app',
    action: 'Click "Generate Draft" on any requirement row',
    outcome: '<=150-word draft citing EV-* IDs, live word count badge, and confidence tag.',
    status: 'Ready',
  },
  {
    id: 'F5',
    name: 'Human Approval Gate',
    where: '/app',
    action: 'Click "Approve Draft" on a CONDITIONAL or DISQUALIFIER row',
    outcome: 'Status changes to HUMAN APPROVED, cap lifts if applicable, and entry logs to /audit.',
    status: 'Ready',
  },
  {
    id: 'F6',
    name: 'Submission Pipeline',
    where: '/app',
    action: 'Open Pipeline tab, assign an owner, and change status',
    outcome: 'Table and progress bar update immediately and persist across refresh.',
    status: 'Ready',
  },
  {
    id: 'F7',
    name: 'Admin Governance & Reset',
    where: '/admin',
    action: 'Change Go-score threshold slider or click "Reset Synthetic Data"',
    outcome: 'Threshold updates live in /app; reset restores defaults cleanly and logs action.',
    status: 'Ready',
  },
  {
    id: 'F8',
    name: 'Audit Trail & AI Self-Eval',
    where: '/audit',
    action: 'Click "Run AI Test Suite (6 Cases)"',
    outcome: 'All 6 deterministic harness checks execute live and display Pass/Fail table.',
    status: 'Ready',
  },
];

export function FeaturesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Feature Claims Matrix (F1–F8)
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Verifiable end-to-end capabilities built client-side with zero login wall. Click any route link to test directly.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3.5">Feature</th>
                <th className="px-5 py-3.5">Where</th>
                <th className="px-5 py-3.5">Do</th>
                <th className="px-5 py-3.5">See</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {FEATURES.map((feat) => (
                <tr key={feat.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 align-top">
                    <span className="font-mono text-xs font-semibold text-blue-800">
                      {feat.id}
                    </span>
                    <p className="mt-0.5 font-semibold text-slate-900">{feat.name}</p>
                  </td>
                  <td className="px-5 py-4 align-top whitespace-nowrap">
                    <Link
                      to={feat.where}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{feat.where}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                  <td className="px-5 py-4 align-top text-slate-700 max-w-xs">
                    {feat.action}
                  </td>
                  <td className="px-5 py-4 align-top text-slate-700 max-w-sm">
                    {feat.outcome}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <StatusPill label={feat.status} tone="emerald" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

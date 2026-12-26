import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export type PillTone = 'emerald' | 'amber' | 'rose' | 'slate' | 'blue';

export function StatusPill({
  label,
  tone,
  showIcon = true,
}: {
  label: string;
  tone: PillTone;
  showIcon?: boolean;
}) {
  const styles: Record<PillTone, string> = {
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    rose: 'bg-rose-50 text-rose-800 border-rose-200',
    blue: 'bg-blue-50 text-blue-800 border-blue-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const icon =
    tone === 'emerald' ? (
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'amber' ? (
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'rose' ? (
      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : null;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${styles[tone]}`}
    >
      {showIcon && icon}
      {label}
    </span>
  );
}

export function getToneForStatus(status: string): PillTone {
  switch (status.toUpperCase()) {
    case 'GO':
    case 'MET':
    case 'HUMAN APPROVED':
    case 'PASS':
    case 'READY':
    case 'APPROVED':
    case 'SUBMITTED':
    case 'HIGH':
      return 'emerald';
    case 'CONDITIONAL':
    case 'PARTIAL':
    case 'WARNING':
    case 'IN_REVIEW':
    case 'DRAFTING':
    case 'MEDIUM':
      return 'amber';
    case 'NO-GO':
    case 'DISQUALIFIER':
    case 'GAP':
    case 'FAIL':
    case 'LOW':
      return 'rose';
    default:
      return 'slate';
  }
}

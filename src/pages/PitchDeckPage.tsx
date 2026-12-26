import { StatusPill } from '../components/StatusPill';

const RAMP_ROWS = [
  {
    year: 'Y1 (Projection)',
    growth: '300',
    enterprise: '20',
    packets: '10,000',
    totalArr: '$1.2M',
    pctBar: 1.2,
  },
  {
    year: 'Y2 (Projection)',
    growth: '1,500',
    enterprise: '120',
    packets: '60,000',
    totalArr: '$6M',
    pctBar: 6,
  },
  {
    year: 'Y3 (Projection)',
    growth: '5,000',
    enterprise: '450',
    packets: '240,000',
    totalArr: '$20M',
    pctBar: 20,
  },
  {
    year: 'Y4 (Projection)',
    growth: '12,500',
    enterprise: '1,200',
    packets: '540,000',
    totalArr: '$50M',
    pctBar: 50,
  },
  {
    year: 'Y5 (Projection)',
    growth: '25,000',
    enterprise: '2,500',
    packets: '1,000,000',
    totalArr: '$100M',
    pctBar: 100,
  },
];

export function PitchDeckPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Pitch Deck &amp; 5-Year US$100M Projection
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Unit economics, itemized Year 5 revenue path, and Local → National → Global expansion roadmap. Every forward metric is explicitly labeled <strong>Projection</strong>.
          </p>
        </div>
        <StatusPill label="All Financials: Projection" tone="amber" showIcon={false} />
      </div>

      {/* Pricing & Unit Economics */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-slate-500">Growth Tier · Projection</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            US$1,200<span className="text-sm font-medium text-slate-500">/yr</span>
          </p>
          <p className="mt-2 text-xs text-slate-600 tabular-nums">
            Estimated delivery cost: ~$220/yr (Projection) · ~82% gross margin
          </p>
          <p className="mt-3 text-sm text-slate-700">
            For NGOs, university research offices, and boutique IT firms bidding quarterly.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-slate-500">Enterprise Tier · Projection</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            US$18,000<span className="text-sm font-medium text-slate-500">/yr</span>
          </p>
          <p className="mt-2 text-xs text-slate-600 tabular-nums">
            Estimated delivery cost: ~$2,800/yr (Projection) · ~84% gross margin
          </p>
          <p className="mt-3 text-sm text-slate-700">
            For multi-country contractors, ministries, and large consulting firms needing custom RBAC &amp; residency.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-slate-500">Audit Add-on · Projection</p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            US$25<span className="text-sm font-medium text-slate-500">/packet</span>
          </p>
          <p className="mt-2 text-xs text-slate-600 tabular-nums">
            Estimated delivery cost: ~$4/packet (Projection) · ~84% gross margin
          </p>
          <p className="mt-3 text-sm text-slate-700">
            Signed export packet with EV-* citation appendix and immutable verification summary.
          </p>
        </div>
      </section>

      {/* Itemized Year 5 Path to US$100M */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Year 5 Path to US$100M (Projection)
          </h2>
          <span className="font-mono text-xl font-bold text-blue-800 tabular-nums">
            Total = US$100M (Projection)
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Growth Revenue (Projection)</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800 tabular-nums">
              25,000 × $1,200
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              $30M
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Enterprise Revenue (Projection)</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800 tabular-nums">
              2,500 × $18,000
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              $45M
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Audit Packets (Projection)</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800 tabular-nums">
              1,000,000 × $25
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
              $25M
            </p>
          </div>
        </div>
      </section>

      {/* Y1-Y5 Ramp Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <h2 className="font-display text-base font-bold text-slate-900">
            5-Year Revenue Ramp (Projection)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">Year</th>
                <th className="px-5 py-3 text-right">Growth Orgs</th>
                <th className="px-5 py-3 text-right">Enterprise Orgs</th>
                <th className="px-5 py-3 text-right">Audit Packets</th>
                <th className="px-5 py-3 text-right">Annual Revenue (Projection)</th>
                <th className="px-5 py-3 w-48">Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {RAMP_ROWS.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                    {row.year}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-700 tabular-nums">
                    {row.growth}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-700 tabular-nums">
                    {row.enterprise}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-700 tabular-nums">
                    {row.packets}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {row.totalArr}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-700"
                        style={{ width: `${row.pctBar}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Local -> National -> Global Expansion */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-blue-700">Stage 1 · Local (Projection)</p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">Dhaka, Bangladesh</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            50 founding organizations, Bangla compliance notes, low-bandwidth offline resilience, and NGOAB / donor tender templates.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-blue-700">Stage 2 · National (Projection)</p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">8 Divisions</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            bKash / SSLCommerz billing, Bangladesh e-GP compliance workflows, university grant offices, and Dhaka data residency.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold text-blue-700">Stage 3 · Global (Projection)</p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">3 Target Markets</h3>
          <ul className="mt-2 space-y-2 text-xs leading-5 text-slate-700">
            <li>
              <strong>1. USA:</strong> English · USD · SOC 2 · US-East residency
            </li>
            <li>
              <strong>2. UK:</strong> English · GBP · UK GDPR · London residency
            </li>
            <li>
              <strong>3. Germany / EU:</strong> German-English · EUR · EU AI Act · Frankfurt residency
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

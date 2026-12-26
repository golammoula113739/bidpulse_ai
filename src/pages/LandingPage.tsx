import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, FileText, ShieldCheck, Target } from 'lucide-react';

const LAUNCH_POST = `Introducing BidPulse AI — built for bid leads and grant writers responding to UNDP, World Bank, USAID, and Bangladesh e-GP tenders.

Most teams spend 40 to 80 manual hours parsing 60-page PDFs into compliance matrices, and roughly 30% of submissions are rushed or disqualified due to one missed mandatory clause.

BidPulse AI extracts mandatory/optional requirements, maps them to verified EV-* evidence records, scores readiness with a strict hard-gate cap at 49 for unapproved disqualifiers, and drafts <=150-word responses with zero hallucinated citations. Try the live zero-login workspace today.`;

export function LandingPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyPost = () => {
    try {
      navigator.clipboard?.writeText(LAUNCH_POST);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Split */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-blue-700">
              AI Grant &amp; RFP Response Automation Platform
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl [text-wrap:balance]">
              Cut RFP compliance and drafting from 40 hours to 4 hours.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Built for NGOs, universities, and mid-size IT firms in Dhaka responding to USAID, World Bank, UNDP, and e-GP tenders with zero missed mandatory clauses and verified EV-* citations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/demo-user"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                <span>Launch Demo User</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/demo-admin"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Open Demo Admin
              </Link>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              Bangladesh PPR 2008 · e-GP compliance · USAID ADS 303 eligibility gating · Zero login required
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img
                src="/src/assets/images/hero_proposal_desk_1798277179001.jpg"
                alt="BidPulse AI proposal team reviewing printed RFP documents at a sunlit Dhaka office table"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Key Outcome Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-slate-200 py-8 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">40h → 4h</p>
            <p className="mt-1 text-sm text-slate-600">Compliance extraction &amp; first draft</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">90%</p>
            <p className="mt-1 text-sm text-slate-600">Faster tender assembly cycle</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">0</p>
            <p className="mt-1 text-sm text-slate-600">Missed mandatory requirements</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">49 cap</p>
            <p className="mt-1 text-sm text-slate-600">Hard gate for unapproved disqualifiers</p>
          </div>
        </div>
      </section>

      {/* Launch Post & 3-Channel Plan */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-slate-900">Launch Post</h2>
                <button
                  type="button"
                  onClick={handleCopyPost}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Post</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-700">
                {LAUNCH_POST}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-slate-900">
                3-Channel Go-To-Market Plan
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Focused distribution reaching procurement teams where active tenders are drafted and reviewed.
              </p>
              <div className="mt-6 divide-y divide-slate-100">
                <div className="py-4 first:pt-0">
                  <h3 className="text-sm font-semibold text-slate-900">
                    01. Dhaka NGO &amp; BASIS Founder Network
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Direct weekly clinic sessions with NGOAB-registered nonprofits, university research offices, and mid-size IT exporters preparing e-GP and donor submissions.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    02. LinkedIn Compliance Tear-Downs
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Bi-weekly anonymized case briefs breaking down real USAID ADS 303 and World Bank disqualification clauses paired with a link to test the live /app matrix.
                  </p>
                </div>
                <div className="py-4 last:pb-0">
                  <h3 className="text-sm font-semibold text-slate-900">
                    03. Audit &amp; Procurement Advisory Partners
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Co-branded readiness audit packets ($25/packet add-on) offered through chartered accounting and tender consultancy firms across Dhaka, Chattogram, and Sylhet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* First 100 Customers Plan */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Path to First 100 Customers
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Converting manual compliance pain into repeatable quarterly grant pipelines across three clear phases.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <FileText className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
              Phase 1 · First 15 Design Partners
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">Days 1–45 · Dhaka</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Onboard 10 NGOs and 5 mid-size IT firms preparing live UNDP/USAID bids. Benchmark time saved from 40h down to 4h and refine EV-* evidence templates.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
              Phase 2 · 45 Growth Teams
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">Days 46–120 · National</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Convert free compliance-matrix audits into $1,200/yr Growth plans via university grant offices, BASIS member mailers, and tender consultant referrals.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <Target className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
              Phase 3 · 100 Active Organizations
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">Days 121–180 · Regional</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Add 5 Enterprise anchors ($18,000/yr) and 35 regional NGOs/contractors across South Asia needing multi-team review gates and audit exports.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Inspect every capability without signing up
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Run F1–F8 live in the browser with synthetic RFPs, verified EV-* records, and a 6-case AI evaluation suite.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/features"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              View Feature Matrix (F1–F8)
            </Link>
            <Link
              to="/app"
              className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Open Workspace
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

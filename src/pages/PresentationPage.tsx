import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    number: '01',
    title: 'Problem',
    headline: 'Manual RFP parsing costs 40–80 hours and drives preventable disqualifications.',
    bullets: [
      'Bid leads at Dhaka NGOs, universities, and mid-size IT firms manually dissect 60-page PDFs from UNDP, World Bank, USAID, and Bangladesh e-GP.',
      'Roughly 30% of submissions are rushed or disqualified because a single mandatory eligibility clause was missed late in review.',
      'Generic chatbots hallucinate fake certifications and cannot prove evidence lineage during compliance audits.',
    ],
    metricLabel: 'Manual Baseline',
    metricValue: '40–80 hrs / RFP',
  },
  {
    number: '02',
    title: 'Solution',
    headline: 'BidPulse AI unifies extraction, citation matching, readiness scoring, and human sign-off.',
    bullets: [
      'Select any tender and extract mandatory/optional clauses with section references and weights in seconds.',
      'Weighted 0–100 Readiness Formula: Mandatory Eligibility Fit (40%), Technical Evidence (30%), Past Performance (20%), Timeline Feasibility (10%).',
      'One-click Markdown and JSON submission packets plus a persistent Submission Pipeline tracker.',
    ],
    metricLabel: 'Target Cycle Time',
    metricValue: '4 hrs / RFP',
  },
  {
    number: '03',
    title: 'AI Harness',
    headline: 'Zero-hallucination guardrails enforced by code, not prompt wishes.',
    bullets: [
      'Read-only Agent A (Extractor) and Agent B (Matcher/Drafter) validate JSON schema, cited EV-* IDs, and <=150-word limits.',
      'Zero matching evidence triggers exact fallback: "No verified evidence found — manual SME input required."',
      'Unapproved mandatory DISQUALIFIER rows automatically cap Readiness Score at 49 (NO-GO) until approved by a named human.',
    ],
    metricLabel: 'Self-Eval Coverage',
    metricValue: '6 / 6 Checks',
  },
  {
    number: '04',
    title: 'Measurable Impact',
    headline: '90% faster first-draft assembly with zero missed mandatory clauses.',
    bullets: [
      'Cuts compliance matrix creation and first-draft assembly from 40 hours down to 4 hours per tender.',
      'Built for Bangladesh PPR 2008 / e-GP and USAID ADS 303 eligibility gating rules from day one.',
      'Runs 100% transparently with live audit trails, admin-configurable GO thresholds, and zero login wall for evaluation.',
    ],
    metricLabel: 'Speed Gain',
    metricValue: '90% Faster',
  },
];

export function PresentationPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Executive Presentation Deck
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Four core slides summarizing the problem, solution, AI harness, and measurable impact.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1))
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums px-1">
            {activeIndex + 1} / {SLIDES.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveIndex((i) => (i + 1) % SLIDES.length)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Focused Active Slide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold text-blue-700">
              Slide {current.number} · {current.title}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              {current.headline}
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-700 sm:text-base">
              {current.bullets.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:w-56 shrink-0">
            <p className="text-xs font-semibold text-slate-500">{current.metricLabel}</p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {current.metricValue}
            </p>
          </div>
        </div>
      </section>

      {/* All 4 Slide Overview Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.number}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`rounded-xl border p-5 text-left transition-colors ${
              idx === activeIndex
                ? 'border-blue-700 bg-blue-50/40'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <p className="font-mono text-xs font-semibold text-blue-800">
              {slide.number}. {slide.title}
            </p>
            <p className="mt-2 text-sm font-semibold leading-5 text-slate-900">
              {slide.headline}
            </p>
            <p className="mt-3 font-mono text-xs text-slate-600 tabular-nums">
              {slide.metricValue}
            </p>
          </button>
        ))}
      </div>

      <div className="flex justify-end">
        <Link
          to="/pitchdeck"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <span>View $100M Financial Projection</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

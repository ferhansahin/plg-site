import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CaseStudy } from '../data/caseStudies';

interface CaseStudyCardProps {
  study: CaseStudy;
  headingLevel?: 'h2' | 'h3';
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study, headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  return (
    <article className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      {study.draft && (
        <div className="mb-3">
          <DraftLabel />
        </div>
      )}
      <CardVisual study={study} />
      <Heading className="text-xl font-semibold leading-snug">
        {study.client}: {study.cardTitle}
      </Heading>
      <p className="mt-3 text-sm leading-relaxed text-stone-700">{study.cardText}</p>
      <div className="mt-auto pt-6">
        <Link
          href={`/case-studies/${study.slug}/`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 underline-offset-4 hover:underline"
        >
          Read the case study<span className="sr-only">: {study.client}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

// Small before/after chart, or the lead metric, at the top of the card.
const CardVisual: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const chart = study.cardChart;
  if (chart) {
    const max = Math.max(...chart.bars.map((b) => b.value));
    return (
      <figure className="mb-5 rounded-xl bg-orange-50 p-4">
        <div className="flex h-24 items-end gap-3" aria-hidden="true">
          {chart.bars.map((b, i) => {
            const best = chart.lowerIsBetter ? i === chart.bars.length - 1 : b.value === max;
            return (
              <div key={b.label} className="flex flex-1 flex-col items-center justify-end gap-1 h-full">
                <span className={`text-sm font-bold ${best ? 'text-orange-700' : 'text-stone-500'}`}>
                  {b.display}
                </span>
                <div
                  className={`w-full rounded-t-md ${best ? 'bg-orange-600' : 'bg-stone-300'}`}
                  style={{ height: `${Math.max(8, (b.value / max) * 64)}px` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1 flex gap-3 text-xs text-stone-500" aria-hidden="true">
          {chart.bars.map((b) => (
            <span key={b.label} className="flex-1 text-center">{b.label}</span>
          ))}
        </div>
        <figcaption className="mt-2 text-xs font-medium text-stone-600">
          {chart.caption}
          <span className="sr-only">
            : {chart.bars.map((b) => `${b.label} ${b.display}`).join(', ')}
          </span>
        </figcaption>
      </figure>
    );
  }
  const m = study.metrics[0];
  if (!m) return null;
  return (
    <div className="mb-5 rounded-xl bg-orange-50 p-4">
      <p className="text-3xl font-extrabold tracking-tight text-orange-700">{m.value}</p>
      <p className="mt-1 text-xs font-medium text-stone-600">{m.label}</p>
    </div>
  );
};

export const DraftLabel: React.FC = () => (
  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
    Draft (only visible locally)
  </span>
);

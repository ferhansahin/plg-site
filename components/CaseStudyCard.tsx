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
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-semibold text-gray-900">{study.client}</p>
        {study.draft && <DraftLabel />}
      </div>
      <p className="mt-1 text-sm text-gray-600">
        {study.sector} · {study.year}
      </p>
      <Heading className="mt-3 text-xl font-semibold leading-snug">{study.headline}</Heading>
      {study.metrics.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {study.metrics.slice(0, 3).map((m) => (
            <li
              key={m.label}
              className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 shadow-sm"
            >
              <span className="font-semibold text-gray-900">{m.value}</span> {m.label}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-6">
        <Link
          href={`/case-studies/${study.slug}/`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 underline-offset-4 hover:underline"
        >
          Read the case study<span className="sr-only">: {study.client}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export const DraftLabel: React.FC = () => (
  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
    Draft (only visible locally)
  </span>
);

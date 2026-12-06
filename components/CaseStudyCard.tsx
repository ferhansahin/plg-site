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

export const DraftLabel: React.FC = () => (
  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
    Draft (only visible locally)
  </span>
);

import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Container } from '../../components/Container';
import { Pill } from '../../components/Pill';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { DraftLabel } from '../../components/CaseStudyCard';
import { BookCallCta } from '../../components/BookCallCta';
import { LeadText } from '../../components/LeadText';
import {
  getCaseStudy,
  visibleCaseStudies,
  type Block,
  type CaseStudy,
} from '../../data/caseStudies';
import { OG_IMAGE, SITE_URL } from '../../data/site';

type NavItem = { slug: string; client: string } | null;

interface Props {
  study: CaseStudy;
  prev: NavItem;
  next: NavItem;
}

const BlockView: React.FC<{ block: Block }> = ({ block }) => {
  switch (block.type) {
    case 'p':
      return <p className="leading-relaxed">{block.text}</p>;
    case 'ul':
      return (
        <ul className="list-disc space-y-3 pl-5 leading-relaxed">
          {block.items.map((item) => (
            <li key={item}>
              <LeadText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="space-y-6">
          {block.items.map((step, i) => (
            <li key={step.lead} className="flex gap-4">
              <span className="mt-0.5 text-sm font-semibold text-orange-700" aria-hidden="true">
                {i + 1}
              </span>
              <div className="leading-relaxed">
                <p>
                  <strong className="font-semibold text-stone-900">{step.lead}</strong>
                  {step.text ? ` ${step.text}` : ''}
                </p>
                {step.items && (
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    {step.items.map((item) => (
                      <li key={item}>
                        <LeadText text={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="border-b border-stone-200">
                {block.headers.map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4 font-semibold text-stone-900">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-stone-100">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-2 pr-4 font-medium text-stone-900">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="py-2 pr-4 tabular-nums">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};

export default function CaseStudyPage({ study, prev, next }: Props) {
  const url = `${SITE_URL}/case-studies/${study.slug}/`;
  const title = `${study.seoTitle ?? `${study.client}: ${study.headline}`} | Ferhan Sahin`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.headline,
    description: study.summary,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE,
    inLanguage: 'en-GB',
    author: { '@type': 'Person', name: 'Ferhan Sahin', url: SITE_URL },
    publisher: { '@type': 'Person', name: 'Ferhan Sahin', url: SITE_URL },
    about: { '@type': 'Organization', name: study.client },
  };

  const facts: [string, string][] = [
    ['Client', `${study.client}, ${study.clientDescription}`],
    ['Role', study.role],
    ['When', study.when],
  ];
  if (study.scope) facts.push(['Scope', study.scope]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={study.summary} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Ferhan Sahin" />
        {study.draft && <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={url} />

        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={study.summary} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1142" />
        <meta property="og:image:height" content="1600" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:site_name" content="Ferhan Sahin" />
        <meta property="og:locale" content="en_GB" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={url} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={study.summary} />
        <meta name="twitter:image" content={OG_IMAGE} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <div className="min-h-screen bg-cream text-stone-900">
        <SiteHeader />
        <main>
          <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-stone-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All case studies
            </Link>

            {/* Header */}
            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">{study.client}</p>
                {study.draft && <DraftLabel />}
              </div>
              <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{study.headline}</h1>
              <dl className="mt-8 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
                {facts.map(([k, v]) => (
                  <React.Fragment key={k}>
                    <dt className="font-semibold text-stone-900">{k}</dt>
                    <dd className="text-stone-700">{v}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </header>

            {/* Metrics */}
            {study.metrics.length > 0 && (
              <dl
                className={`mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2${study.metrics.length >= 4 ? ' lg:grid-cols-4' : study.metrics.length === 3 ? ' lg:grid-cols-3' : ''}`}
              >
                {study.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">{m.value}</dd>
                    <dd className="mt-1 text-sm text-stone-600">{m.label}</dd>
                  </div>
                ))}
              </dl>
            )}
            {study.metricsCaption && <p className="mt-3 text-sm text-stone-600">{study.metricsCaption}</p>}

            <div className="max-w-3xl text-stone-700">
              {study.sections.map((section) => (
                <section key={section.heading} className="mt-12">
                  <h2 className="text-2xl font-bold text-stone-900">{section.heading}</h2>
                  <div className="mt-4 space-y-5">
                    {section.blocks.map((block, i) => (
                      <BlockView key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}

              {study.testimonial && (
                <figure className="mt-12 rounded-2xl border border-stone-200 bg-white p-6">
                  <blockquote className="text-lg leading-relaxed text-stone-800">
                    &ldquo;{study.testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-stone-600">
                    <span className="font-semibold text-stone-900">{study.testimonial.name}</span>,{' '}
                    {study.testimonial.role}, {study.testimonial.company}
                  </figcaption>
                </figure>
              )}

              {study.tools.length > 0 && (
                <section className="mt-12">
                  <h2 className="text-2xl font-bold text-stone-900">Tools</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {study.tools.map((t) => (
                      <li key={t}>
                        <Pill>{t}</Pill>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {study.recognition && study.recognition.length > 0 && (
                <section className="mt-12">
                  <h2 className="text-2xl font-bold text-stone-900">Recognition</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {study.recognition.map((r) => (
                      <li key={r}>
                        <Pill>{r}</Pill>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {study.sources && study.sources.length > 0 && (
                <section className="mt-12">
                  <h2 className="text-2xl font-bold text-stone-900">Sources</h2>
                  <ul className="mt-4 space-y-2">
                    {study.sources.map((src) => (
                      <li key={src.url}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 underline underline-offset-4"
                        >
                          {src.label}
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className="mt-16">
              <BookCallCta />
            </div>

            {/* Previous / next */}
            {(prev || next) && (
              <nav
                aria-label="More case studies"
                className="mt-10 flex flex-col gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:justify-between"
              >
                {prev ? (
                  <Link
                    href={`/case-studies/${prev.slug}/`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:underline"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous case study: {prev.client}
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link
                    href={`/case-studies/${next.slug}/`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:underline"
                  >
                    Next case study: {next.client} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </nav>
            )}
          </Container>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: visibleCaseStudies.map((c) => ({ params: { slug: c.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.slug);
  const study = getCaseStudy(slug);
  if (!study) return { notFound: true };

  const i = visibleCaseStudies.findIndex((c) => c.slug === slug);
  const toNav = (c?: CaseStudy): NavItem => (c ? { slug: c.slug, client: c.client } : null);

  return {
    props: {
      study,
      prev: toNav(visibleCaseStudies[i - 1]),
      next: toNav(visibleCaseStudies[i + 1]),
    },
  };
};

import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { ArrowLeft, ArrowRight, ExternalLink, Send } from 'lucide-react';
import { Container } from '../../components/Container';
import { Pill } from '../../components/Pill';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { DraftLabel } from '../../components/CaseStudyCard';
import { getCaseStudy, visibleCaseStudies, type CaseStudy } from '../../data/caseStudies';
import { CALENDLY_URL, OG_IMAGE, SITE_URL } from '../../data/site';

type NavItem = { slug: string; client: string } | null;

interface Props {
  study: CaseStudy;
  prev: NavItem;
  next: NavItem;
}

// Shows a lead phrase like "Research first:" in bold.
const Bullet: React.FC<{ text: string }> = ({ text }) => {
  const i = text.indexOf(': ');
  if (i > 0 && i < 40) {
    return (
      <li>
        <strong className="font-semibold text-gray-900">{text.slice(0, i + 1)}</strong>
        {text.slice(i + 1)}
      </li>
    );
  }
  return <li>{text}</li>;
};

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-10">
    <h2 className="text-2xl font-bold">{title}</h2>
    <div className="mt-3 text-gray-700">{children}</div>
  </section>
);

export default function CaseStudyPage({ study, prev, next }: Props) {
  const url = `${SITE_URL}/case-studies/${study.slug}/`;
  const title = `${study.client}: ${study.headline} | Ferhan Sahin`;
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

      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white text-gray-900">
        <SiteHeader />
        <main>
          <Container className="pt-10 pb-12 sm:pt-14 sm:pb-16">
            <Link
              href="/case-studies/"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All case studies
            </Link>

            {/* Header */}
            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">{study.client}</p>
                {study.draft && <DraftLabel />}
              </div>
              <p className="mt-1 text-sm text-gray-600">
                {study.sector} · {study.year} · {study.role}
              </p>
              <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
                {study.headline}
              </h1>
            </header>

            {/* Metrics */}
            {study.metrics.length > 0 && (
              <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {study.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="text-4xl font-extrabold tracking-tight text-gray-900">{m.value}</dd>
                    <dd className="mt-1 text-sm text-gray-600">{m.label}</dd>
                  </div>
                ))}
              </dl>
            )}
            {study.metricsCaption && (
              <p className="mt-3 text-sm text-gray-600">{study.metricsCaption}</p>
            )}

            <div className="max-w-3xl">
              {study.context && (
                <Block title="Context">
                  <p className="leading-relaxed">{study.context}</p>
                </Block>
              )}
              <Block title="The challenge">
                <p className="leading-relaxed">{study.problem}</p>
              </Block>
              <Block title={study.whatIDidHeading ?? 'What I did'}>
                <ul className="list-disc space-y-3 pl-5 leading-relaxed">
                  {study.whatIDid.map((item) => (
                    <Bullet key={item} text={item} />
                  ))}
                </ul>
              </Block>
              {study.result && (
                <Block title="The result">
                  <p className="leading-relaxed">{study.result}</p>
                </Block>
              )}
              {study.forYou && (
                <Block title="What this means for you">
                  <p className="leading-relaxed">{study.forYou}</p>
                </Block>
              )}

              {study.tools.length > 0 && (
                <section className="mt-10">
                  <h2 className="text-2xl font-bold">Tools</h2>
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
                <section className="mt-10">
                  <h2 className="text-2xl font-bold">Recognition</h2>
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
                <section className="mt-10">
                  <h2 className="text-2xl font-bold">Sources</h2>
                  <ul className="mt-4 space-y-2">
                    {study.sources.map((src) => (
                      <li key={src.url}>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 underline underline-offset-4 hover:text-black"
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

            {/* Call to action */}
            <section className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Start with a 30‑minute call</h2>
              <p className="mt-2 text-sm text-gray-700">
                No pressure, no pitch — just clarity on where growth is stuck and what to do next.
              </p>
              <div className="mt-4">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-black"
                >
                  Book a discovery call <Send className="h-4 w-4" />
                </a>
              </div>
            </section>

            {/* Previous / next */}
            {(prev || next) && (
              <nav aria-label="More case studies" className="mt-10 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between">
                {prev ? (
                  <Link href={`/case-studies/${prev.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:underline">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous case study: {prev.client}
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link href={`/case-studies/${next.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:underline">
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

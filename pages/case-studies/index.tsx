import React from 'react';
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { Container } from '../../components/Container';
import { Badge } from '../../components/Badge';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteFooter';
import { CaseStudyCard } from '../../components/CaseStudyCard';
import { visibleCaseStudies, type CaseStudy } from '../../data/caseStudies';
import { OG_IMAGE, SITE_URL } from '../../data/site';

interface Props {
  studies: CaseStudy[];
}

const TITLE = 'Case studies | Ferhan Sahin';
const DESCRIPTION =
  'Real work, real numbers. Each one starts with a problem a founder or growth team will recognise.';
const URL = `${SITE_URL}/case-studies/`;

export default function CaseStudiesIndex({ studies }: Props) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Ferhan Sahin" />
        <link rel="canonical" href={URL} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1142" />
        <meta property="og:image:height" content="1600" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:site_name" content="Ferhan Sahin" />
        <meta property="og:locale" content="en_GB" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={URL} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-white text-gray-900">
        <SiteHeader />
        <main>
          <Container className="pt-14 pb-12 sm:pt-20 sm:pb-16">
            <div className="mb-6 flex items-center gap-3">
              <Badge>Selected Work</Badge>
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Case studies</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">{DESCRIPTION}</p>

            {studies.length > 0 ? (
              <div className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2${studies.length >= 3 ? ' lg:grid-cols-3' : ''}`}>
                {studies.map((s) => (
                  <CaseStudyCard key={s.slug} study={s} />
                ))}
              </div>
            ) : (
              <p className="mt-10 text-gray-600">New case studies are on their way. Check back soon.</p>
            )}
          </Container>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { studies: visibleCaseStudies },
});

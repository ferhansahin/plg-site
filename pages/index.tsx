import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import type { GetStaticProps } from 'next';
import { ArrowRight } from 'lucide-react';
import { Section } from '../components/Section';
import { Container } from '../components/Container';
import { Eyebrow } from '../components/Eyebrow';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { BookCallCta } from '../components/BookCallCta';
import { visibleCaseStudies, type CaseStudy } from '../data/caseStudies';
import {
  BRAND_GROUPS,
  CALENDLY_URL,
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  OG_IMAGE,
  SITE_URL,
  TESTIMONIALS,
} from '../data/site';

const TITLE = 'Ferhan Sahin | Growth consultancy for companies entering new markets';
const DESCRIPTION =
  'Moving into a new market? I measure first, find the channels that pay back, then set up AI workflows that keep working after the project ends.';

const steps = [
  {
    title: 'Measure first.',
    text: 'Before spending more, I check the tracking and agree what a real customer is: a booking, an activated user, a repeat order. Not a click or a sign-up.',
  },
  {
    title: 'Fix the weakest step.',
    text: "One clear view of the funnel shows where people drop out. That's where the first experiments go. What doesn't pay back stops.",
  },
  {
    title: 'Build the system.',
    text: 'Lead research, outreach drafts, reports and lifecycle messages built with AI, with a person approving anything that gets sent. It stays with you when the project ends.',
  },
];

const offers = [
  {
    title: 'Growth diagnostic',
    length: '2 weeks',
    text: 'Tracking check, funnel review, and the three things to stop, start and test first. A written plan and one working session.',
  },
  {
    title: 'Market entry project',
    length: '6 weeks',
    text: 'Pick the first customers and cities, choose the channels, build the target lists, launch the first outreach, and set up the dashboard. Ends with results and a 90-day plan.',
  },
];

const sectionClass = 'py-14 sm:py-20 border-t border-stone-100';
const darkButton =
  'inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-black';

interface HomeProps {
  studies: CaseStudy[];
}

export default function Home({ studies }: HomeProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Ferhan Sahin',
    description: DESCRIPTION,
    url: SITE_URL,
    image: OG_IMAGE,
    email: CONTACT_EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
    founder: {
      '@type': 'Person',
      name: 'Ferhan Sahin',
      jobTitle: 'Growth consultant',
      sameAs: [CONTACT_LINKEDIN],
    },
    areaServed: ['Europe', 'United States'],
    serviceType: ['Growth diagnostic', 'Market entry project'],
  };

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Ferhan Sahin" />
        <link rel="canonical" href={`${SITE_URL}/`} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1142" />
        <meta property="og:image:height" content="1600" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:site_name" content="Ferhan Sahin" />
        <meta property="og:locale" content="en_GB" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${SITE_URL}/`} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <div className="min-h-screen bg-cream text-stone-900">
        <SiteHeader />

        <main id="home">
          {/* Hero */}
          <Container className="pt-16 pb-14 sm:pt-28 sm:pb-20">
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
              Grow in a new market without guessing.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              Moving into a new country? I help you choose the right customers, channels and cities, measure what
              really pays back, and set up the systems that keep growth going after the project ends.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className={darkButton}>
                Book a 30-minute call <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/case-studies/"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-cream"
              >
                See the work
              </Link>
            </div>
            <p className="mt-8 text-sm text-stone-600">
              Worked with Coca-Cola, Sanofi, Pfizer, Leica, Peugeot and 80+ startups and agencies.
            </p>
          </Container>

          {/* Who this is for */}
          <Section id="fit">
            <Container className={sectionClass}>
              <Eyebrow>Who this is for</Eyebrow>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                You&apos;ll get the most from working with me if:
              </h2>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  "You're entering a new country or city, and people there don't know you yet.",
                  "You spend on marketing but can't say which channel brings customers who stay.",
                  'You have a small team and would rather build skills in-house than hire another agency.',
                ].map((item) => (
                  <li key={item} className="rounded-2xl border border-stone-200 bg-white p-6 leading-relaxed text-stone-700">
                    {item}
                  </li>
                ))}
              </ul>
            </Container>
          </Section>

          {/* How I work */}
          <Section id="method">
            <Container className={sectionClass}>
              <Eyebrow as="h2">How I work</Eyebrow>
              <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <p className="text-sm font-semibold text-orange-700">{i + 1}</p>
                    <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-stone-700">{s.text}</p>
                  </li>
                ))}
              </ol>
            </Container>
          </Section>

          {/* Ways to work together */}
          <Section id="services">
            <Container className={sectionClass}>
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Ways to work together</h2>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {offers.map((o) => (
                  <div key={o.title} className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold">{o.title}</h3>
                    <p className="mt-1 text-sm font-medium text-orange-700">{o.length}</p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-700">{o.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="text-stone-700">Prices on request.</p>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className={darkButton}>
                  Book a call <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Container>
          </Section>

          {/* Selected work */}
          {studies.length > 0 && (
            <Section id="work">
              <Container className={sectionClass}>
                <Eyebrow>Selected work</Eyebrow>
                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Case studies</h2>
                <div
                  className={`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2${studies.length >= 3 ? ' lg:grid-cols-3' : ''}`}
                >
                  {studies.slice(0, 3).map((s) => (
                    <CaseStudyCard key={s.slug} study={s} headingLevel="h3" />
                  ))}
                </div>
                <div className="mt-8">
                  <Link
                    href="/case-studies/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 underline-offset-4 hover:underline"
                  >
                    See all case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Container>
            </Section>
          )}

          {/* Brands */}
          <Section id="brands">
            <Container className={sectionClass}>
              <Eyebrow as="h2">Brands I&apos;ve worked with</Eyebrow>
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                {BRAND_GROUPS.map((g) => (
                  <div key={g.label}>
                    <h3 className="text-sm font-semibold text-stone-900">{g.label}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {g.brands.map((b) => (
                        <li key={b} className="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-600">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-stone-600">…and 80+ startups, agencies and founder-led brands.</p>
            </Container>
          </Section>

          {/* What clients say: hidden until there are at least two */}
          {TESTIMONIALS.length >= 2 && (
            <Section id="testimonials">
              <Container className={sectionClass}>
                <Eyebrow as="h2">What clients and colleagues say</Eyebrow>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {TESTIMONIALS.map((t) => (
                    <figure key={t.name} className="rounded-2xl border border-stone-200 bg-white p-6">
                      <blockquote className="text-lg leading-relaxed text-stone-800">&ldquo;{t.quote}&rdquo;</blockquote>
                      <figcaption className="mt-4 text-sm text-stone-600">
                        <span className="font-semibold text-stone-900">{t.name}</span>, {t.role}, {t.company}
                        {t.relation ? ` (${t.relation})` : ''}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Container>
            </Section>
          )}

          {/* About */}
          <Section id="about">
            <Container className={sectionClass}>
              <Eyebrow as="h2">About</Eyebrow>
              <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-5 md:gap-12">
                <div className="mx-auto w-full max-w-md md:order-last md:col-span-2 md:max-w-none">
                  <figure>
                    <Image
                      src="/ferhan-sahin-speaking.jpg"
                      alt="Ferhan Sahin speaking to an audience at AI Builders Lisbon, with her talk slide on screen"
                      width={900}
                      height={600}
                      className="aspect-[3/2] w-full rounded-2xl object-cover"
                    />
                    <figcaption className="mt-2 text-sm text-stone-600">Speaking at AI Builders Lisbon</figcaption>
                  </figure>
                </div>
                <div className="space-y-4 text-lg leading-relaxed text-stone-700 md:col-span-3">
                  <p>
                    I&apos;m Ferhan, a growth marketer based in Lisbon. I&apos;ve spent ten years on both sides: agency
                    work for global brands like Coca-Cola and Sanofi, and in-house growth as the only marketer at
                    startups.
                  </p>
                  <p>
                    Most of my roles started the same way: lots of activity, no reliable view of what worked. So I build
                    the measurement first, then decide what to scale and what to stop.
                  </p>
                  <p>
                    I&apos;ve helped grow AI Builders Lisbon, a community of people building with AI, through its events,
                    and I build my own growth workflows with Claude every day. Before marketing I planned events, and I
                    still think in-person is one of the most underused channels there is.
                  </p>
                  <p>
                    I&apos;ve worked in Türkiye, India, the UK, the US and Portugal, so new markets feel familiar. Turkish,
                    English, some Portuguese and German.
                  </p>
                </div>
              </div>
            </Container>
          </Section>

          {/* Final call to action */}
          <Container className="pb-16 sm:pb-24">
            <BookCallCta id="contact" />
          </Container>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => ({
  props: { studies: visibleCaseStudies },
});

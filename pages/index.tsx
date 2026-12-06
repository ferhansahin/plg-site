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

const TITLE = 'Ferhan Sahin | Growth marketing consultancy for startups and scale-ups';
const DESCRIPTION =
  'Growth marketing consultancy for funded startups, scale-ups and established brands. I measure first, find the channels that pay back, then set up AI workflows your team keeps.';

const fit = [
  {
    title: 'Growth has stalled',
    text: "People like the product, but sign-ups, sales or repeat orders have flattened and you're not sure why.",
    tags: ['Funnel analysis', 'Conversion'],
  },
  {
    title: "You can't see what's working",
    text: "Budget goes into ads and content, but you can't say which channel brings customers who stay and pay.",
    tags: ['Attribution', 'Product analytics'],
  },
  {
    title: "You're launching something new",
    text: 'A new product, a new customer group or a new country. You need to know who to target first and which channels to test.',
    tags: ['Launches', 'Market entry'],
  },
  {
    title: 'You want to own your growth',
    text: "You have a small team and would rather build the skills and systems in-house than rent another agency.",
    tags: ['AI workflows', 'Team training'],
  },
];

const steps = [
  {
    title: 'Measure first.',
    text: 'Before spending more, I check the tracking and agree what a real customer is: a booking, an activated user, a repeat order. Not a click or a sign-up.',
    result: 'Clean tracking, a funnel dashboard and one number everyone agrees on.',
    tags: ['Tracking', 'Funnel analytics'],
  },
  {
    title: 'Fix the weakest step.',
    text: "The funnel shows where people drop out, so that's where the first experiments go. Tests are ranked by likely payback, and what doesn't pay back stops.",
    result: 'A ranked test plan and results you can see every week.',
    tags: ['Conversion', 'Channel tests'],
  },
  {
    title: 'Automate what works.',
    text: 'Lead research, outreach drafts, reports and lifecycle messages run on AI workflows, with a person approving anything that gets sent.',
    result: 'Systems your team owns and runs after the project ends.',
    tags: ['AI automation', 'Lifecycle', 'CRM'],
  },
];

const results = [
  { value: '~3.8x', label: 'new users a month, April to June 2026,', client: 'Meetball', href: '/case-studies/meetball/' },
  { value: '#1', label: 'in Education on the App Store,', client: 'Uni Compare', href: '/case-studies/uni-compare/' },
  { value: '£1.12', label: 'cost per install, down from £3.28,', client: 'Uni Compare', href: '/case-studies/uni-compare/' },
  { value: '+43%', label: 'registrations year on year,', client: 'Uni Compare', href: '/case-studies/uni-compare/' },
];

const Tags: React.FC<{ tags: string[] }> = ({ tags }) => (
  <p className="text-xs font-medium uppercase tracking-[0.12em] text-stone-500">{tags.join(' · ')}</p>
);

const offers = [
  {
    label: 'Start here',
    title: 'Growth diagnostic',
    text: 'Tracking check, funnel review, and the three things to stop, start and test first. A written plan and one working session.',
  },
  {
    label: 'Flagship',
    flagship: true,
    title: 'Growth system build',
    text: 'I find where your product loses customers, fix the biggest leaks, and automate what works: tracking, lifecycle messages, outreach and reporting, with AI doing the heavy lifting. Works for a new product, audience or country too. Ends with results and a 90-day plan.',
  },
  {
    label: 'After the build',
    title: 'Ongoing growth consultancy',
    text: 'Part-time, hands-on support once the basics are in place. I run a weekly numbers review with your team, keep experiments and automations moving, and coach the people who will own growth.',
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
    serviceType: ['Growth diagnostic', 'Growth system build', 'Growth consultancy'],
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
              Grow your business without guessing.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              I help funded startups, scale-ups and established brands find the customers and channels that really pay back, fix the weak
              spots in the funnel, and set up AI systems that keep growth going after the project ends. Launching in a
              new country? I&apos;ve done that in five.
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
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-stone-200 pt-8 lg:grid-cols-4">
              {results.map((r) => (
                <div key={r.value}>
                  <dt className="sr-only">{r.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">{r.value}</dd>
                  <dd className="mt-1 text-sm leading-snug text-stone-600">
                    {r.label}{' '}
                    <Link href={r.href} className="font-medium text-orange-700 underline underline-offset-4">
                      {r.client}
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-stone-600">
              Worked with Coca-Cola, Sanofi, Pfizer, Leica, Peugeot and 80+ startups and agencies.
            </p>
          </Container>

          {/* Who this is for */}
          <Section id="fit">
            <Container className={sectionClass}>
              <Eyebrow>Who this is for</Eyebrow>
              <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl">
                Growth marketing for funded startups, scale-ups and established brands
              </h2>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {fit.map((f) => (
                  <li key={f.title} className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-stone-900">{f.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-stone-700">{f.text}</p>
                    <div className="mt-5 border-t border-stone-100 pt-4">
                      <Tags tags={f.tags} />
                    </div>
                  </li>
                ))}
              </ul>
            </Container>
          </Section>

          {/* How I work */}
          <Section id="method">
            <Container className={sectionClass}>
              <Eyebrow>How I work</Eyebrow>
              <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl">
                Measure, fix, then automate. In that order.
              </h2>
              <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex flex-col border-t-2 border-orange-700 pt-5">
                    <p className="text-sm font-semibold text-orange-700">0{i + 1}</p>
                    <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-stone-700">{s.text}</p>
                    <p className="mt-4 rounded-xl bg-white p-4 text-sm leading-relaxed text-stone-700">
                      <span className="font-semibold text-stone-900">You get: </span>
                      {s.result}
                    </p>
                    <div className="mt-4">
                      <Tags tags={s.tags} />
                    </div>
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
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {offers.map((o) => (
                  <div
                    key={o.title}
                    className={`flex flex-col rounded-2xl p-6 shadow-sm ${o.flagship ? 'bg-stone-900 text-white' : 'border border-stone-200 bg-white'}`}
                  >
                    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${o.flagship ? 'text-orange-300' : 'text-orange-700'}`}>
                      {o.label}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{o.title}</h3>
                    <p className={`mt-3 text-sm leading-relaxed ${o.flagship ? 'text-stone-200' : 'text-stone-700'}`}>{o.text}</p>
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
                  <Image
                    src="/ferhan-sahin-speaking.jpg"
                    alt="Ferhan Sahin speaking to an audience at AI Builders Lisbon, with her talk slide on screen"
                    width={900}
                    height={600}
                    className="aspect-[3/2] w-full rounded-2xl object-cover"
                  />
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

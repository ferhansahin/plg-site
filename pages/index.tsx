import React from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import type { GetStaticProps } from "next";
import { ArrowRight, Award } from "lucide-react";
import { Section } from "../components/Section";
import { Container } from "../components/Container";
import { Eyebrow } from "../components/Eyebrow";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { BookCallCta } from "../components/BookCallCta";
import { visibleCaseStudies, type CaseStudy } from "../data/caseStudies";
import {
  BRAND_GROUPS,
  BRAND_LOGOS,
  CALENDLY_URL,
  CONTACT_EMAIL,
  CONTACT_LINKEDIN,
  OG_IMAGE,
  SITE_URL,
  TESTIMONIALS,
} from "../data/site";

const TITLE =
  "Ferhan Sahin | Growth marketing consultancy for startups and scale-ups";
const DESCRIPTION =
  "Growth marketing consultant in Lisbon, working with funded startups, scale-ups and established brands. Better tracking, channels that pay for themselves, and AI workflows your team can run.";

const fit = [
  {
    title: "Growth has stalled",
    text: "The product is good, but the numbers have flattened and nobody can say why. I find out, and fix the step that's costing you the most.",
    tags: ["Funnel analysis", "Conversion"],
  },
  {
    title: "You can't tell what's working",
    text: "You spend every month, but can't say which channel brings the customers who stay. I'll tell you, with numbers you can trust.",
    tags: ["Attribution", "Product analytics"],
  },
  {
    title: "You're launching something new",
    text: "A new product or a new country. I've launched in five, so I know where to start and what to skip.",
    tags: ["Launches", "Market entry"],
  },
  {
    title: "You'd rather build it in-house",
    text: "You don't want another agency. I set it up properly, then hand it over to your team.",
    tags: ["AI workflows", "Team training"],
  },
];

const steps = [
  {
    title: "Get the numbers right",
    text: "Most tracking I inherit is half broken. I fix it first, and we agree what a real customer is for you: a booking, an active user, a second order.",
    result:
      "Tracking you can trust and a simple dashboard people actually look at.",
    tags: ["Tracking", "Funnel analytics"],
  },
  {
    title: "Fix what costs you most",
    text: "The funnel shows where people give up. I test there first, and anything that doesn't pay for itself gets cut.",
    result: "A short list of tests and a weekly update on how they're doing.",
    tags: ["Conversion", "Channel tests"],
  },
  {
    title: "Automate the rest",
    text: "Lead generation that knows who your buyers are, and messages that win back the users you're losing. AI does the repetitive work, and a person approves anything that goes out.",
    result: "Workflows your team can run without me.",
    tags: ["AI automation", "Lifecycle", "CRM"],
  },
];

const results = [
  {
    value: "~30k",
    label: "monthly active users,",
    client: "Crawler",
    href: "/case-studies/crawler/",
  },
  {
    value: "#1",
    label: "in Education on the App Store,",
    client: "Uni Compare",
    href: "/case-studies/uni-compare/",
  },
  {
    value: "£1.12",
    label: "cost per install, down from £3.28,",
    client: "Uni Compare",
    href: "/case-studies/uni-compare/",
  },
  {
    value: "~3.8x",
    label: "new users a month, April to June 2026,",
    client: "Meetball",
    href: "/case-studies/meetball/",
  },
];

const logoNames = new Set(BRAND_LOGOS.map((l) => l.name));

const Tags: React.FC<{ tags: string[] }> = ({ tags }) => (
  <p className="text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
    {tags.join(" · ")}
  </p>
);

const offers = [
  {
    label: "Start here",
    title: "Growth diagnostic",
    text: "I go through your tracking, funnel and channels and tell you straight what to stop, what to keep and what to test next. In writing, then on a call.",
  },
  {
    label: "Flagship",
    flagship: true,
    title: "Growth system build",
    text: "The main project. I find where you're losing customers, fix the worst of it, and set up your tracking, outreach, emails and reporting so they keep running, with AI where it actually saves time. Works for launches too. You get the results and a plan for the next 90 days.",
  },
  {
    label: "After the build",
    title: "Ongoing growth consultancy",
    text: "Senior growth help, part-time. I go through the numbers with your team every week, keep the tests and automations moving, and make whoever owns growth better at it.",
  },
];

const sectionClass = "py-14 sm:py-20 border-t border-stone-100";
const darkButton =
  "inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-black";

interface HomeProps {
  studies: CaseStudy[];
}

export default function Home({ studies }: HomeProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Ferhan Sahin",
    description: DESCRIPTION,
    url: SITE_URL,
    image: OG_IMAGE,
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lisbon",
      addressCountry: "PT",
    },
    founder: {
      "@type": "Person",
      name: "Ferhan Sahin",
      jobTitle: "Growth consultant",
      sameAs: [CONTACT_LINKEDIN],
    },
    areaServed: ["Europe", "United States"],
    serviceType: [
      "Growth diagnostic",
      "Growth system build",
      "Growth consultancy",
    ],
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
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <div className="min-h-screen bg-cream text-stone-900">
        <SiteHeader />

        <main id="home">
          {/* Hero */}
          <Container className="pt-16 pb-14 sm:pt-28 sm:pb-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
                  I get people to sign up, come back and pay.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
                  I&apos;m Ferhan, a growth lead based in Lisbon. For 10+ years
                  I&apos;ve done this for some of the world&apos;s biggest
                  brands and for fast-growing startups across the US and Europe.
                  Then I prove it in the numbers, and set up AI that keeps it
                  working after I&apos;ve gone.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={darkButton}
                  >
                    Book a 30-minute call{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/case-studies/"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-cream"
                  >
                    See the work
                  </Link>
                </div>
              </div>
              <figure className="relative lg:col-span-5">
                <div className="relative">
                  <Image
                    src="/ferhan-sahin-hackathon-judge.jpg"
                    alt="Ferhan Sahin on stage with the other judges at Grona's Growth Marketing Hackathon at 42 Lisboa"
                    width={1200}
                    height={900}
                    priority
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-sm"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-900 shadow-sm">
                    Hackathon judge and mentor, Lisbon 2026
                  </span>
                </div>
                <figcaption className="mt-4 flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                  <Award
                    className="mt-0.5 h-6 w-6 flex-none text-orange-700"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-snug text-stone-700">
                    <span className="block font-semibold text-stone-900">
                      2× winner, UK Digital Excellence Awards
                    </span>
                    Best Use of TikTok and Paid Social Campaign of the Year, for{" "}
                    <Link
                      href="/case-studies/uni-compare/"
                      className="font-medium text-orange-700 underline underline-offset-4"
                    >
                      Uni Compare
                    </Link>
                  </span>
                </figcaption>
              </figure>
            </div>
            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-stone-200 pt-8 lg:grid-cols-4">
              {results.map((r) => (
                <div key={r.value}>
                  <dt className="sr-only">{r.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                    {r.value}
                  </dd>
                  <dd className="mt-1 text-sm leading-snug text-stone-600">
                    {r.label}{" "}
                    <Link
                      href={r.href}
                      className="font-medium text-orange-700 underline underline-offset-4"
                    >
                      {r.client}
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-stone-600">
              Coca-Cola, Renault, Peugeot, Sanofi, Pfizer, Leica and 80+
              startups and agencies.
            </p>
          </Container>

          {/* Who this is for */}
          <Section id="fit">
            <Container className={sectionClass}>
              <Eyebrow>Who this is for</Eyebrow>
              <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl">
                Who I work best with
              </h2>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {fit.map((f) => (
                  <li
                    key={f.title}
                    className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
                  >
                    <h3 className="text-lg font-semibold text-stone-900">
                      {f.title}
                    </h3>
                    <p className="mt-2 flex-1 leading-relaxed text-stone-700">
                      {f.text}
                    </p>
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
                How I work
              </h2>
              <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {steps.map((s, i) => (
                  <li
                    key={s.title}
                    className="flex flex-col border-t-2 border-orange-700 pt-5"
                  >
                    <p className="text-sm font-semibold text-orange-700">
                      0{i + 1}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-stone-700">
                      {s.text}
                    </p>
                    <p className="mt-4 rounded-xl bg-white p-4 text-sm leading-relaxed text-stone-700">
                      <span className="font-semibold text-stone-900">
                        You get:{" "}
                      </span>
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
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Ways to work together
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {offers.map((o) => (
                  <div
                    key={o.title}
                    className={`flex flex-col rounded-2xl p-6 shadow-sm ${o.flagship ? "bg-stone-900 text-white" : "border border-stone-200 bg-white"}`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${o.flagship ? "text-orange-300" : "text-orange-700"}`}
                    >
                      {o.label}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{o.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${o.flagship ? "text-stone-200" : "text-stone-700"}`}
                    >
                      {o.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="text-stone-700">Prices on request.</p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={darkButton}
                >
                  Book a call{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Container>
          </Section>

          {/* Selected work */}
          {studies.length > 0 && (
            <Section id="work">
              <Container className={sectionClass}>
                <Eyebrow>Selected work</Eyebrow>
                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  Case studies
                </h2>
                <div
                  className={`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2${studies.length >= 3 ? " lg:grid-cols-3" : ""}`}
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
                    See all case studies{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Container>
            </Section>
          )}

          {/* Brands */}
          <Section id="brands">
            <Container className={sectionClass}>
              <Eyebrow as="h2">Brands I&apos;ve worked with</Eyebrow>
              <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
                {BRAND_LOGOS.map((l) => (
                  <li
                    key={l.name}
                    className="flex h-16 items-center justify-center rounded-xl border border-stone-200 bg-white px-3 sm:h-20 sm:px-4"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={l.src}
                      alt={l.name}
                      loading="lazy"
                      className="max-h-7 max-w-full object-contain sm:max-h-9 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
                    />
                  </li>
                ))}
              </ul>
              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {BRAND_GROUPS.map((g) => (
                  <div key={g.label}>
                    <h3 className="text-sm font-semibold text-stone-900">
                      {g.label}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {g.brands
                        .filter((b) => !logoNames.has(b))
                        .map((b) => (
                          <li
                            key={b}
                            className="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-600"
                          >
                            {b}
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-stone-600">
                …and 80+ startups, agencies and founder-led brands.
              </p>
            </Container>
          </Section>

          {/* What clients say: hidden until there are at least two */}
          {TESTIMONIALS.length >= 2 && (
            <Section id="testimonials">
              <Container className={sectionClass}>
                <Eyebrow as="h2">What clients and colleagues say</Eyebrow>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {TESTIMONIALS.map((t) => (
                    <figure
                      key={t.name}
                      className="rounded-2xl border border-stone-200 bg-white p-6"
                    >
                      <blockquote className="text-lg leading-relaxed text-stone-800">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-4 text-sm text-stone-600">
                        <span className="font-semibold text-stone-900">
                          {t.name}
                        </span>
                        , {t.role}, {t.company}
                        {t.relation ? ` (${t.relation})` : ""}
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
                    alt="Ferhan Sahin speaking to an audience in Lisbon"
                    width={900}
                    height={600}
                    className="aspect-[3/2] w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="space-y-4 text-lg leading-relaxed text-stone-700 md:col-span-3">
                  <p>
                    I&apos;ve spent 10+ years in growth, first at agencies for
                    brands like Coca-Cola, Renault and Sanofi, then in-house at
                    startups, often as the only marketer on the team.
                  </p>
                  <p>
                    My job has always been simple: get people to sign up, come
                    back and pay, and prove it in the numbers. That&apos;s why I
                    sort out the measurement before anything else.
                  </p>
                  <p>
                    I&apos;ve helped grow AI Builders Lisbon, a community of
                    people building with AI, through its events, and I use
                    Claude every day to build my own growth workflows. Before
                    marketing I planned events, and I still think meeting people
                    in person is underrated.
                  </p>
                  <p>
                    In 2026 I was a judge and mentor at Grona&apos;s Growth
                    Marketing Hackathon at 42 Lisboa, which kicked off their Web
                    Summit week.
                  </p>
                  <p>
                    I&apos;ve worked in Türkiye, India, the UK, the US and
                    Portugal, so I&apos;m used to starting from scratch
                    somewhere new. I speak Turkish and English, plus some
                    Portuguese and German.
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

import React from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import type { GetStaticProps } from "next";
import {
  ArrowRight,
  BadgeCheck,
  Award,
  BarChart3,
  Bot,
  Briefcase,
  CheckCircle2,
  Gauge,
  Globe2,
  Languages,
  MapPin,
  RefreshCw,
  Rocket,
  Quote,
  Search,
  SearchX,
  Target,
  Trophy,
  User,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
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

const fit: { icon: LucideIcon; title: string; text: string; tags: string[] }[] = [
  {
    icon: Gauge,
    title: "Growth has stalled",
    text: "The numbers have flattened and nobody knows why. I find the leak and fix it.",
    tags: ["Funnel analysis", "Conversion"],
  },
  {
    icon: SearchX,
    title: "You can't tell what's working",
    text: "You spend every month but can't see which channel brings customers who stay.",
    tags: ["Attribution", "Product analytics"],
  },
  {
    icon: Rocket,
    title: "You're launching something new",
    text: "A new product or a new country. I've launched in nine.",
    tags: ["Launches", "Market entry"],
  },
  {
    icon: Users,
    title: "You'd rather build it in-house",
    text: "No more agencies. I set it up properly, then hand it to your team.",
    tags: ["AI workflows", "Team training"],
  },
];

const steps: { icon: LucideIcon; title: string; text: string; result: string }[] = [
  {
    icon: BarChart3,
    title: "Measure",
    text: "Fix the tracking and agree what a real customer is.",
    result: "Numbers you can trust",
  },
  {
    icon: Target,
    title: "Fix",
    text: "Test where people drop off. Cut what doesn't pay.",
    result: "Weekly test results",
  },
  {
    icon: Bot,
    title: "Automate",
    text: "AI does the repetitive work. A person approves what goes out.",
    result: "Workflows your team runs",
  },
];

type ResultVisual = "users" | "rank" | "cost" | "growth";
const results: {
  value: string;
  label: string;
  client: string;
  href: string;
  visual: ResultVisual;
}[] = [
  {
    value: "~30k",
    label: "monthly active users",
    client: "Crawler",
    href: "/case-studies/crawler/",
    visual: "users",
  },
  {
    value: "#1",
    label: "in Education, App Store",
    client: "Uni Compare",
    href: "/case-studies/uni-compare/",
    visual: "rank",
  },
  {
    value: "£1.12",
    label: "cost per install",
    client: "Uni Compare",
    href: "/case-studies/uni-compare/",
    visual: "cost",
  },
  {
    value: "~3.8x",
    label: "new users a month",
    client: "Meetball",
    href: "/case-studies/meetball/",
    visual: "growth",
  },
];

// Small visuals for the results strip. Sizes are drawn to the real numbers.
const ResultGraphic: React.FC<{ visual: ResultVisual }> = ({ visual }) => {
  if (visual === "cost") {
    // Coin stacks drawn to scale: £3.28 is about 3x £1.12.
    const Stack = ({ n, on }: { n: number; on: boolean }) => (
      <span className="flex flex-col-reverse items-center">
        {Array.from({ length: n }).map((_, i) => (
          <span
            key={i}
            className={`-mt-1 block h-2.5 w-9 rounded-full border ${on ? "border-orange-700 bg-orange-500" : "border-stone-400 bg-stone-300"}`}
          />
        ))}
      </span>
    );
    return (
      <div className="flex items-end gap-4 text-[11px] font-medium" aria-hidden="true">
        <span className="flex flex-col items-center gap-1 text-stone-500">
          <Stack n={6} on={false} />
          <span>£3.28</span>
        </span>
        <ArrowRight className="mb-5 h-4 w-4 text-stone-400" />
        <span className="flex flex-col items-center gap-1 text-orange-700">
          <Stack n={2} on />
          <span>£1.12</span>
        </span>
      </div>
    );
  }
  if (visual === "growth") {
    // One person in April, ~3.8 in June (the last one drawn partly).
    return (
      <div className="flex items-end gap-2 text-[11px] font-medium sm:gap-3" aria-hidden="true">
        <span className="flex flex-col items-center gap-1 text-stone-500">
          <User className="h-6 w-6 text-stone-400" />
          <span>Apr</span>
        </span>
        <ArrowRight className="mb-5 h-4 w-4 text-stone-400" />
        <span className="flex flex-col items-center gap-1 text-orange-700">
          <span className="flex">
            {[1, 1, 1, 0.8].map((o, i) => (
              <User
                key={i}
                className="-ml-1 h-5 w-5 first:ml-0 text-orange-600 sm:h-6 sm:w-6"
                style={{ opacity: o === 1 ? 1 : 0.45 }}
              />
            ))}
          </span>
          <span>Jun</span>
        </span>
      </div>
    );
  }
  const Icon = visual === "users" ? Users : Trophy;
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-orange-700" aria-hidden="true">
      <Icon className="h-5 w-5" />
    </span>
  );
};

const logoNames = new Set(BRAND_LOGOS.map((l) => l.name));

const Tags: React.FC<{ tags: string[] }> = ({ tags }) => (
  <p className="text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
    {tags.join(" · ")}
  </p>
);

const offers: {
  icon: LucideIcon;
  label: string;
  title: string;
  text: string;
  flagship?: boolean;
  bestFor: string;
  // A real result from a case study that shows this kind of work.
  proof: { stat: string; text: string; client: string; href: string };
}[] = [
  {
    icon: Search,
    label: "Start here",
    title: "Growth diagnostic",
    text: "A straight review of your tracking, funnel and channels: what to stop, keep and test next.",
    bestFor: "Teams whose numbers have flattened and nobody knows why",
    proof: { stat: "~30k", text: "monthly users, with event tracking and drop-off analysis", client: "Crawler", href: "/case-studies/crawler/" },
  },
  {
    icon: Wrench,
    label: "Flagship",
    flagship: true,
    title: "Growth system build",
    text: "I find where you lose customers, fix it, and set up tracking, outreach, emails and reporting that keep running. Plus a 90-day plan.",
    bestFor: "Startups ready to grow that don't have the systems yet",
    proof: { stat: "887 → 3,401", text: "new users a month, after a lifecycle programme built from zero", client: "Meetball", href: "/case-studies/meetball/" },
  },
  {
    icon: RefreshCw,
    label: "After the build",
    title: "Ongoing growth consultancy",
    text: "A team of marketing experts, supported by AI agents, working on your growth continuously: weekly numbers, tests, automations and a sharper in-house team.",
    bestFor: "Teams that want growth to keep going after the build",
    proof: { stat: "£3.28 → £1.12", text: "cost per install over a seven-week campaign, optimised as it ran", client: "Uni Compare", href: "/case-studies/uni-compare/" },
  },
];

// About section: what a client gets. Each line restates something already on the site
// (services, method, fit sections).
const aboutPromises = [
  "Senior, hands-on help, backed by a team of marketing experts and AI agents.",
  "Tracking you can trust, and spend cut where it doesn't pay.",
  "Systems your team keeps running after I hand them over.",
]

const aboutFacts: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: Briefcase, value: "10+ years", label: "in growth marketing" },
  { icon: Globe2, value: "9+ countries", label: "brands across Europe, the UK, US, Türkiye and India" },
  { icon: Users, value: "80+", label: "startups, agencies and brands" },
  { icon: Award, value: "2× winner", label: "UK Digital Excellence Awards" },
  { icon: Languages, value: "4 languages", label: "Turkish, English, some Portuguese and German" },
  { icon: MapPin, value: "Lisbon", label: "working across Europe and the US" },
];

// Warm tones from the site palette (cream, orange, stone).
// Light green, dark red and burgundy tones (Ferhan, 7 Dec 2026).
const QUOTE_TONES = [
  { card: "bg-[#dfeadb]", accent: "text-[#3d6b45]", avatar: "bg-[#3d6b45]", text: "text-stone-900", meta: "text-stone-700", name: "text-stone-900" },
  { card: "bg-[#f3dad6]", accent: "text-[#9b2c2c]", avatar: "bg-[#9b2c2c]", text: "text-stone-900", meta: "text-stone-700", name: "text-stone-900" },
  { card: "bg-[#ecd8e0]", accent: "text-[#7a1f3d]", avatar: "bg-[#7a1f3d]", text: "text-stone-900", meta: "text-stone-700", name: "text-stone-900" },
  { card: "bg-[#e7e9d4]", accent: "text-[#5d6b2f]", avatar: "bg-[#5d6b2f]", text: "text-stone-900", meta: "text-stone-700", name: "text-stone-900" },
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
                  I&apos;m Ferhan, a growth lead in Lisbon. 10+ years with global
                  brands and fast-growing startups. I prove it in the numbers,
                  then set up AI that keeps it working.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
                    Previously at
                  </span>
                  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-base font-bold tracking-tight text-stone-900">
                    <li>Wunderman Thompson</li>
                    <li aria-hidden="true" className="hidden h-4 w-px bg-stone-300 sm:block" />
                    <li>Omnicom Media Group</li>
                  </ul>
                </div>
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
                    src="/ferhan-sahin-speaking.jpg"
                    alt="Ferhan Sahin speaking to an audience in Lisbon"
                    width={900}
                    height={600}
                    priority
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-sm"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-900 shadow-sm">
                    Speaking in Lisbon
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
            <dl className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {results.map((r) => (
                <div
                  key={r.value}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex min-h-14 items-end">
                    <ResultGraphic visual={r.visual} />
                  </div>
                  <div>
                    <dt className="sr-only">{r.label}</dt>
                    <dd className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                      {r.value}
                    </dd>
                    <dd className="mt-1 text-sm leading-snug text-stone-600">
                      {r.label},{" "}
                      <Link
                        href={r.href}
                        className="font-medium text-orange-700 underline underline-offset-4"
                      >
                        {r.client}
                      </Link>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex items-start gap-2 text-sm font-medium text-stone-800">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" aria-hidden="true" />
              Every number here is from a real client project, and links to its case study.
            </p>
            <p className="mt-3 text-sm text-stone-600">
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
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                      <f.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-stone-900">
                      {f.title}
                    </h3>
                    <p className="mt-1 flex-1 leading-relaxed text-stone-700">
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
                Measure, fix, automate
              </h2>
              <ol className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative flex flex-col items-start">
                    <div className="flex items-center gap-3">
                      <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-white">
                        <s.icon className="h-6 w-6" aria-hidden="true" />
                        <span className="absolute -right-1 -top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                          {i + 1}
                        </span>
                      </span>
                      <h3 className="text-xl font-bold">{s.title}</h3>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight
                        className="absolute -right-8 top-4 hidden h-6 w-6 text-orange-600 md:block"
                        aria-hidden="true"
                      />
                    )}
                    <p className="mt-4 leading-relaxed text-stone-700">{s.text}</p>
                    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-stone-900 shadow-sm">
                      <span className="text-orange-700">You get</span> {s.result}
                    </p>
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
                    className={`flex flex-col rounded-2xl p-6 shadow-sm ${o.flagship ? "bg-[#6b3a22] text-white" : "border border-stone-200 bg-white"}`}
                  >
                    <div className="flex items-center justify-between">
                      <p
                        className={`text-xs font-semibold uppercase tracking-[0.18em] ${o.flagship ? "text-orange-300" : "text-orange-700"}`}
                      >
                        {o.label}
                      </p>
                      <o.icon
                        className={`h-6 w-6 ${o.flagship ? "text-orange-300" : "text-orange-700"}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 text-lg font-semibold">{o.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${o.flagship ? "text-orange-50/90" : "text-stone-700"}`}
                    >
                      {o.text}
                    </p>
                    <p
                      className={`mt-4 text-sm ${o.flagship ? "text-orange-50/90" : "text-stone-700"}`}
                    >
                      <span
                        className={`block text-xs font-semibold uppercase tracking-[0.14em] ${o.flagship ? "text-orange-300" : "text-stone-500"}`}
                      >
                        Best for
                      </span>
                      {o.bestFor}
                    </p>
                    <div className="mt-auto pt-5">
                      <Link
                        href={o.proof.href}
                        className={`block rounded-xl p-4 transition-colors ${o.flagship ? "bg-white/10 hover:bg-white/15" : "bg-orange-50 hover:bg-orange-100"}`}
                      >
                        <span
                          className={`block text-xs font-semibold uppercase tracking-[0.14em] ${o.flagship ? "text-orange-300" : "text-orange-700"}`}
                        >
                          Proof: {o.proof.client}
                        </span>
                        <span
                          className={`mt-1 block text-2xl font-extrabold tracking-tight ${o.flagship ? "text-white" : "text-stone-900"}`}
                        >
                          {o.proof.stat}
                        </span>
                        <span
                          className={`mt-1 block text-sm leading-snug ${o.flagship ? "text-orange-50/90" : "text-stone-700"}`}
                        >
                          {o.proof.text}
                        </span>
                      </Link>
                    </div>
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
                  {TESTIMONIALS.map((t, i) => {
                    const tone = QUOTE_TONES[i % QUOTE_TONES.length];
                    const initials = t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2);
                    return (
                      <figure
                        key={t.name}
                        className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${tone.card}`}
                      >
                        <Quote
                          className={`h-8 w-8 ${tone.accent}`}
                          aria-hidden="true"
                        />
                        <blockquote className={`mt-3 flex-1 text-lg leading-relaxed ${tone.text}`}>
                          {t.quote}
                        </blockquote>
                        <figcaption className={`mt-6 flex items-center gap-3 text-sm ${tone.meta}`}>
                          <span
                            className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full text-sm font-bold text-white ${tone.avatar}`}
                            aria-hidden="true"
                          >
                            {initials}
                          </span>
                          <span>
                            <span className={`block font-semibold ${tone.name}`}>
                              {t.name}
                            </span>
                            {t.role}, {t.company}
                            {t.relation ? ` (${t.relation})` : ""}
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </Container>
            </Section>
          )}

          {/* About */}
          <Section id="about">
            <Container className={sectionClass}>
              <Eyebrow as="h2">About</Eyebrow>
              <div className="mt-6 grid grid-cols-1 items-start gap-8 md:grid-cols-5 md:gap-12">
                <div className="relative mx-auto w-full max-w-md md:order-last md:col-span-2 md:max-w-none">
                  <Image
                    src="/ferhan-sahin-hackathon-judge.jpg"
                    alt="Ferhan Sahin on stage with the other judges at Grona's Growth Marketing Hackathon at 42 Lisboa"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-900 shadow-sm">
                    Hackathon judge and mentor, Lisbon 2026
                  </span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                    Hi, I&apos;m Ferhan.
                  </h3>
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-stone-700">
                    <p>
                      I&apos;m a growth marketing lead in Lisbon, and I really
                      love what I do: I help fast-growing companies grow even
                      faster.
                    </p>
                    <p>
                      I studied economics and entrepreneurship. In 10+ years
                      I&apos;ve worked across many parts of marketing, from PR
                      to lifecycle marketing: for global brands at Wunderman
                      Thompson and Omnicom Media Group, then for startups. So I
                      see the whole journey, not just one
                      channel.
                    </p>
                    <p>
                      Outside client work, I help grow AI Builders Lisbon
                      through its events. This year I sat on the jury at
                      Grona&apos;s Growth Marketing Hackathon at 42 Lisboa,
                      mentoring the teams and helping choose the best growth
                      marketing proposal.
                    </p>
                  </div>
                  <p className="mt-6 font-semibold text-stone-900">
                    What you get working with me
                  </p>
                  <ul className="mt-3 space-y-2 text-base leading-relaxed text-stone-700">
                    {aboutPromises.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-1 h-5 w-5 flex-none text-orange-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={`${darkButton} mt-6`}
                  >
                    Book a 30-minute call{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {aboutFacts.map((f) => (
                      <li
                        key={f.label}
                        className="rounded-2xl border border-stone-200 bg-white p-4"
                      >
                        <f.icon className="h-5 w-5 text-orange-700" aria-hidden="true" />
                        <p className="mt-2 text-xl font-extrabold tracking-tight text-stone-900">
                          {f.value}
                        </p>
                        <p className="text-sm leading-snug text-stone-600">{f.label}</p>
                      </li>
                    ))}
                  </ul>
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

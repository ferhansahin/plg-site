// Case studies shown on /case-studies, /case-studies/[slug] and the homepage.
//
// Rules:
// - Text in [square brackets] is a placeholder still to be filled.
// - Any case study with a placeholder must have draft: true.
// - Drafts are never built for production (no page, not on the index,
//   homepage or sitemap). In `npm run dev` they show with a "Draft" label
//   so they can be previewed.

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  draft: boolean;
  client: string;
  headline: string;
  summary: string;
  sector: string;
  year: string;
  role: string;
  metrics: Metric[];
  context: string;
  problem: string;
  whatIDid: string[];
  result: string;
  forYou: string;
  tools: string[];
  sourceLink?: { label: string; url: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'uni-compare',
    // Draft until the [My own part] bullet below is filled or removed.
    draft: true,
    client: 'Uni Compare',
    headline: '38% more installs and 54% cheaper installs during UK Clearing',
    summary:
      'A TikTok app-install campaign for a UK university comparison app, in the busiest week of the student year.',
    sector: 'Education app (UK)',
    year: '2023',
    role: "Strategist at 360-OM, Uni Compare's growth agency",
    metrics: [
      { value: '+38%', label: 'app installs' },
      { value: '+43%', label: 'registrations, year on year' },
      { value: '−54%', label: 'cost per install vs 2022' },
      { value: '#8', label: 'globally in App Store education on Results Day' },
    ],
    context:
      'Uni Compare is a UK website and app that helps students research and compare universities. Every summer, Clearing is the rush when students without a place try to find one, mostly right after results day.',
    problem:
      'Win app installs and registrations from 18 to 24 year olds in a short, high-pressure window, at a cost the business could sustain.',
    whatIDid: [
      'Built the campaign around a student survey, so every ad showed a real Clearing problem and how the app solved it.',
      "Ran TikTok App Promotion ads with 10 videos and 5 headlines, letting TikTok's automated creative optimisation find the best combinations instead of manual A/B tests.",
      'Worked with hand-picked education creators on student-made content that followed TikTok trends, with download cards and countdowns in the ads.',
      '[My own part, e.g. owned measurement from impression to install to registration, and the reporting behind budget decisions]',
    ],
    result:
      "+38% installs, +43% registrations and 54% lower cost per install than 2022. The app reached #8 globally in the App Store education category on Results Day, and the approach also lowered install costs on Uni Compare's regular campaigns.",
    forYou:
      'If you need installs that turn into registered users, not just cheap clicks, this is how I run it.',
    tools: [
      'TikTok Ads (App Promotion, Smart Creative)',
      'Creator UGC',
      'App install and registration tracking',
    ],
    sourceLink: {
      label: "Read TikTok's case study",
      url: 'https://ads.tiktok.com/business/en/inspiration/uni-compare-tiktok-success-stories',
    },
  },
  {
    slug: 'meetball',
    draft: true,
    client: 'Meetball',
    headline:
      'From no tracking to a weekly growth rhythm, as the only marketer [replace with a result once I have one]',
    summary: 'Building the growth engine for a self-serve consumer platform from zero.',
    sector: 'Consumer platform, [events and communities]',
    year: '2025 to 2026',
    role: 'Head of Growth',
    // [to fill]
    metrics: [],
    context:
      'Meetball is a self-serve consumer platform for [events and communities]. I joined as Head of Growth in November 2025 as the only marketer, responsible for sign-ups, activation and retention.',
    problem:
      'There was no reliable view of the funnel, so nobody could say where people dropped off or which channels brought users who stayed.',
    whatIDid: [
      'Measurement first: set up tracking in Amplitude and Mixpanel, agreed what counts as a sign-up, an active user and a retained user, defined a North Star metric, and built the KPI reporting the team worked from each week.',
      'Fixed activation: wrote the activation framework and onboarding journeys around the first moment users get value, then ran experiments on whichever step lost the most people, across lifecycle messaging, paid, content and outbound.',
      'New channels: built outbound in Instantly and Apollo from nothing, and created playbooks and organiser dashboards to get attendees active at Startup World Cup and SIM Conference.',
    ],
    result: '[to fill]',
    forYou: "If your product has users but you can't see where they stall, this is where I start.",
    tools: ['Amplitude', 'Mixpanel', 'Customer.io', 'Instantly', 'Apollo'],
  },
  {
    slug: 'brenton-way',
    draft: true,
    client: 'Brenton Way',
    headline: '+20% [client / customer] retention for US consumer and DTC brands',
    summary:
      "Funnel analytics, forecasting and executive dashboards for a US growth agency's consumer accounts.",
    sector: 'US consumer and DTC',
    year: '2024 to 2025',
    role: 'Strategic Account Manager, Growth Analytics',
    metrics: [{ value: '+20%', label: '[client / customer] retention' }],
    context:
      'Brenton Way is a [US] growth and performance agency. From July 2024 to July 2025 I led growth analytics for its consumer and DTC accounts, across web, app, CRM and paid acquisition.',
    problem: '[to fill]',
    whatIDid: [
      'One view of the journey: mapped customer journeys in Amplitude, Mixpanel and AppsFlyer to find where buyers dropped off between first visit, first purchase and repeat purchase.',
      'Forecasts and dashboards: built KPI forecasting frameworks and executive dashboards, so budget decisions used cost per acquisition and later conversion, not platform metrics.',
      'Moved spend to what paid back: allocated budget across channels by downstream results, cutting channels that looked cheap but brought customers who never returned.',
    ],
    result: '+20% [client / customer] retention. [second number if I have one]',
    forYou: "If you spend on ads but can't see which customers come back, this is the work.",
    tools: ['Amplitude', 'Mixpanel', 'AppsFlyer', 'Looker Studio'],
  },
];

// Drafts are only visible in local dev, never in the production build.
const showDrafts = process.env.NODE_ENV === 'development';

export const publishedCaseStudies = caseStudies.filter((c) => !c.draft);

export const visibleCaseStudies = caseStudies.filter((c) => !c.draft || showDrafts);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return visibleCaseStudies.find((c) => c.slug === slug);
}

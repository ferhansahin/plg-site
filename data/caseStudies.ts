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
  // Small caption under the metrics, e.g. "Results, year on year".
  metricsCaption?: string;
  context?: string;
  problem: string;
  // Heading for the bullets. Defaults to "What I did".
  whatIDidHeading?: string;
  // A lead phrase before the first colon is shown in bold.
  whatIDid: string[];
  result?: string;
  forYou?: string;
  tools: string[];
  // Awards and other recognition, shown as tags.
  recognition?: string[];
  sources?: { label: string; url: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    // Source: "Selected work" PDF, December 2026.
    slug: 'uni-compare',
    draft: false,
    client: 'Uni Compare',
    headline: 'From student worries to #1 in the App Store',
    summary:
      'A TikTok app-install campaign for a UK university comparison app, in the busiest week of the student year.',
    sector: 'Education app (UK)',
    year: '1 July to 17 August 2023',
    role: 'Strategy lead, Clearing 2023 TikTok campaign (with 360 OM)',
    metrics: [
      { value: '+38%', label: 'installs (54,380)' },
      { value: '+43%', label: 'registrations (32,239)' },
      { value: '£1.12', label: 'cost per install, down from £3.28' },
      { value: '#1', label: 'App Store Education, #8 overall on Results Day' },
    ],
    metricsCaption: 'Results, year on year',
    problem:
      'Every summer, UK students go through Clearing, the scramble for remaining university places, with little guidance and a lot of stress. Uni Compare wanted to be the app they turned to, and to grow installs in that short window.',
    whatIDidHeading: 'What we did',
    whatIDid: [
      'Research first: surveyed students who had been through Clearing. Their main worries: not enough guidance, anxiety about phone calls, feeling alone, unclear course availability.',
      'Problem to solution creative: each worry became an ad showing how the app helps, made with seven education creators for authenticity.',
      'Testing at scale: 10 videos and 5 headlines, with the best combinations found automatically.',
      'Built around one key moment: the campaign peaked on A-level Results Day, with countdowns in the retargeting ads.',
    ],
    tools: [
      'TikTok Ads (App Promotion, Smart Creative)',
      'Creator UGC',
      'App install and registration tracking',
    ],
    recognition: [
      'Paid Social Media Campaign of the Year',
      'Best Use of TikTok',
      'UK Digital Excellence Awards',
      'Official TikTok for Business case study',
    ],
    sources: [
      {
        label: 'TikTok for Business case study',
        url: 'https://ads.tiktok.com/business/en/inspiration/uni-compare-tiktok-success-stories',
      },
      {
        label: '360 OM write-up',
        url: 'https://www.360om.agency/news-insights/tiktok-publishes-uni-compare-360-oms-award-winning-clearing-campaign-case-study',
      },
    ],
  },
  {
    // Source: "Selected work" PDF, December 2026.
    slug: 'crawler',
    draft: false,
    client: 'Crawler',
    headline: 'Letting the data reshape the product',
    summary:
      'After relaunching, Crawler needed people to keep coming back and actually use deals in bars, not just download the app.',
    sector: 'New York nightlife and bar deals app',
    year: '2026',
    role: 'Growth Marketing Manager',
    metrics: [{ value: '~30k', label: 'monthly users' }],
    problem:
      'After relaunching, Crawler needed people to keep coming back and actually use deals in bars, not just download the app.',
    whatIDid: [
      'Set up the analytics from scratch, so the team could see the full journey from first open to redeeming a deal.',
      'Ran deep analysis of where users dropped off. The findings changed the product itself, its user experience and design, not only the marketing.',
    ],
    result:
      'The app has since grown to nearly 30,000 monthly active users. The lesson I bring to every client: measure what is really happening before spending more.',
    tools: [],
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

// Case studies shown on /case-studies, /case-studies/[slug] and the homepage.
//
// Rules:
// - Text in [square brackets] is a placeholder or a fact still to confirm.
// - Any case study with a placeholder, or waiting for a sign-off, must have
//   draft: true.
// - Drafts are never built for production (no page, not on the index,
//   homepage or sitemap). In `npm run dev` they show with a "Draft" label
//   so they can be previewed.
// - British English, no em dashes.

export interface Metric {
  value: string;
  label: string;
}

// Content blocks for the body of a case study page.
// In "ul" items and "steps" sub-items, a lead phrase before the first colon
// (e.g. "Research first: ...") is shown in bold.
export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'steps'; items: { lead: string; text?: string; items?: string[] }[] }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] };

export interface CaseSection {
  heading: string;
  blocks: Block[];
}

export interface CaseStudy {
  slug: string;
  draft: boolean;
  // Why it is a draft, for whoever picks it up next.
  draftReason?: string;
  client: string;
  // One line about the client, shown after the client name.
  clientDescription: string;
  headline: string;
  // Meta description for the page.
  summary: string;
  // Optional page <title>, without " | Ferhan Sahin".
  // Defaults to "{client}: {headline}".
  seoTitle?: string;
  // Card shown on the homepage and the index: "{client}: {cardTitle}".
  cardTitle: string;
  cardText: string;
  when: string;
  role: string;
  scope?: string;
  metrics: Metric[];
  // Small caption under the metrics, e.g. "Results, year on year".
  metricsCaption?: string;
  sections: CaseSection[];
  tools: string[];
  // Awards and other recognition, shown as tags.
  recognition?: string[];
  testimonial?: { quote: string; name: string; role: string; company: string };
  sources?: { label: string; url: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    // Source: website rebuild brief, 6 Dec 2026.
    slug: 'meetball',
    // Numbers approved and [TO CONFIRM] lines confirmed by Ferhan, 6 Dec 2026.
    draft: false,
    client: 'Meetball',
    clientDescription: 'an early-stage networking and community platform (Lisbon)',
    headline: 'An AI-native lifecycle programme, built from zero',
    seoTitle: 'Meetball: an AI-native lifecycle programme',
    summary:
      'How I built onboarding, activation and retention journeys for a community app, with Claude, from strategy to live templates.',
    cardTitle: 'an AI-native lifecycle programme, built from zero',
    cardText:
      'Head of Growth. Onboarding, activation and retention journeys across email, push and in-app for three user types, drafted with Claude in about 2 hours and built into a pipeline from strategy to live template. New users grew from 887 to 3,401 a month between April and June 2026.',
    when: 'Nov 2025 to Jun 2026',
    role: 'Head of Growth, the only marketer',
    scope: 'Lifecycle strategy, email and notification programme, tracking and funnel dashboard',
    metrics: [
      { value: '887 → 3,401', label: 'new users a month, April to June 2026' },
      { value: '~3.8x', label: 'new users, April to June 2026' },
      { value: '~3.6x', label: 'monthly active users, April to June 2026' },
    ],
    sections: [
      {
        heading: 'The challenge',
        blocks: [
          {
            type: 'p',
            text: 'Meetball had three kinds of users (members, event attendees and Space hosts) and almost no lifecycle communication. People signed up, often at events, and many never came back. There was no shared view of where they dropped out, and the team was too small to hand-build dozens of journeys.',
          },
        ],
      },
      {
        heading: 'The approach',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                lead: 'Measure first.',
                text: 'I set up the event tracking and a funnel dashboard, so we could see which step lost the most people.',
              },
              {
                lead: 'Strategy in hours.',
                text: "Using Claude with Meetball's product context, I drafted the full lifecycle strategy (onboarding, activation and retention, for each user type) and the first version of the email and notification map in about 2 hours.",
              },
              {
                lead: 'One register for every message.',
                text: 'Each message is one row: priority, journey, trigger event, channel, template, subject, call to action, trigger logic, landing destination, template ID and build status. Engineering could build from it without me in the loop.',
              },
              {
                lead: 'An AI-native pipeline, from idea to live template.',
                text: 'I turned the process into a set of Claude skills, so each step is repeatable:',
                items: [
                  'notification strategy and brainstorming, mapped to the user journey',
                  'the register, checked for well-formed triggers and channel choice',
                  "copy for every channel in one pass, in Meetball's tone of voice",
                  'React Email templates, deployed to Resend as drafts',
                  'push and in-app copy changes as a ready pull request',
                  'a sync check that flags drift between the register and the live app',
                ],
              },
              {
                lead: 'Rules across the programme.',
                items: [
                  'At most one lifecycle email per user per day, and three push notifications.',
                  'No push and email for the same immediate action.',
                  'Email for recovery, not real time.',
                  'Several events combined into one digest.',
                  'A message is cancelled if the user already did the action before it sends.',
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'What we built',
        blocks: [
          {
            type: 'ul',
            items: [
              'Ten journeys: welcome and profile completion, first action, the core "I can help" loop and conversation recovery, post lifecycle, Space activation for members and for hosts, conference activation, event preparation for hosts, "post for someone", and re-engagement at 14 and 30 days.',
              '**About 30 messages** across email, push and in-app, prioritised P1 to P4 against launch, so the core activation moments shipped first.',
              'An event series for Startup World Cup: pre-event, event day, inactive attendee, post-event and feedback.',
            ],
          },
        ],
      },
      {
        heading: 'Results',
        blocks: [
          {
            type: 'table',
            caption: 'New users and monthly active users, April to June 2026',
            headers: ['Month', 'New users', 'Monthly active users'],
            rows: [
              ['April 2026', '887', '978'],
              ['May 2026', '1,127', '1,296'],
              ['June 2026', '3,401', '3,529'],
            ],
          },
          {
            type: 'ul',
            items: [
              'New users grew about 3.8x from April to June, and monthly active users about 3.6x.',
              'The honest read: monthly active users closely tracked new users, so most activity came from new sign-ups, not returning users. The sign-up journey and early retention were the problem to solve. That is exactly what the lifecycle programme was designed for, and why activation emails came first.',
              'Meetball wound down in June 2026, before the full programme could run long enough to measure its effect on retention.',
            ],
          },
        ],
      },
      {
        heading: "What I'd do next",
        blocks: [
          {
            type: 'ul',
            items: [
              'Fix the sign-up journey first: the biggest drop.',
              'Measure 7-day and 30-day return rates by cohort, before and after the activation emails.',
              'Run the event series at the next conference.',
            ],
          },
        ],
      },
    ],
    tools: ['Claude (custom skills)', 'OneSignal', 'Resend', 'React Email', 'Mixpanel', 'Amplitude'],
  },
  {
    // Source: "Selected work" PDF (Dec 2026) and website rebuild brief (6 Dec 2026).
    slug: 'uni-compare',
    draft: false,
    client: 'Uni Compare',
    clientDescription: 'a UK university comparison app',
    headline: 'From student worries to #1 in Education on the App Store (#8 overall)',
    summary:
      'A TikTok app-install campaign for a UK university comparison app, in the busiest week of the student year.',
    cardTitle: 'Clearing 2023 campaign',
    cardText:
      'Strategy lead, with 360 OM. Installs up 38% to 54,380 and registrations up 43% to 32,239, while cost per install fell from £3.28 to £1.12. #1 in Education on the App Store on Results Day (#8 overall).',
    when: '1 July to 17 August 2023',
    role: 'Strategy lead, Clearing 2023 TikTok campaign (with 360 OM)',
    metrics: [
      { value: '+38%', label: 'installs (54,380)' },
      { value: '+43%', label: 'registrations (32,239)' },
      { value: '£1.12', label: 'cost per install, down from £3.28' },
      { value: '#1', label: 'App Store Education, #8 overall on Results Day' },
    ],
    metricsCaption: 'Results, year on year',
    sections: [
      {
        heading: 'The challenge',
        blocks: [
          {
            type: 'p',
            text: 'Every summer, UK students go through Clearing, the scramble for remaining university places, with little guidance and a lot of stress. Uni Compare wanted to be the app they turned to, and to grow installs in that short window.',
          },
        ],
      },
      {
        heading: 'What we did',
        blocks: [
          {
            type: 'ul',
            items: [
              'Research first: surveyed students who had been through Clearing. Their main worries: not enough guidance, anxiety about phone calls, feeling alone, unclear course availability.',
              'Problem to solution creative: each worry became an ad showing how the app helps, made with seven education creators for authenticity.',
              'Testing at scale: 10 videos and 5 headlines, with the best combinations found automatically.',
              'Built around one key moment: the campaign peaked on A-level Results Day, with countdowns in the retargeting ads.',
            ],
          },
        ],
      },
      {
        heading: 'Why it worked',
        blocks: [
          {
            type: 'p',
            text: 'The lower cost per install shows efficiency, not just more spend.',
          },
        ],
      },
    ],
    tools: [
      'TikTok Ads (App Promotion, Smart Creative)',
      'Creator UGC',
      'App install and registration tracking',
    ],
    // Caroline's 2023 campaign confirmed as this one by Ferhan, 6 Dec 2026.
    testimonial: {
      quote:
        "She was pivotal in working with our paid social team to drive forward award nominated activity for [Uni Compare's] peak campaign in 2023.",
      name: 'Caroline Constable',
      role: 'Head of Client Services',
      company: '360 OM',
    },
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
    // Source: "Selected work" PDF (Dec 2026) and website rebuild brief (6 Dec 2026).
    // Osmos confirmed OK to name by Ferhan, 6 Dec 2026.
    // Still open: a before and after number, if one is available.
    slug: 'crawler',
    draft: false,
    client: 'Crawler',
    clientDescription: 'a New York nightlife and bar deals app',
    headline: 'Letting the data reshape the product',
    summary:
      'After relaunching, Crawler needed people to keep coming back and actually use deals in bars, not just download the app.',
    cardTitle: 'nightlife app, New York',
    cardText:
      'Growth marketing, with Osmos. Event tracking, drop-off analysis and a daily score card for an app with nearly 30,000 monthly users.',
    when: '2026',
    role: 'Growth Marketing Manager',
    metrics: [{ value: '~30k', label: 'monthly users' }],
    sections: [
      {
        heading: 'The challenge',
        blocks: [
          {
            type: 'p',
            text: 'After relaunching, Crawler needed people to keep coming back and actually use deals in bars, not just download the app.',
          },
        ],
      },
      {
        heading: 'What I did',
        blocks: [
          {
            type: 'ul',
            items: [
              'Set up the analytics from scratch, so the team could see the full journey from first open to redeeming a deal.',
              'Ran deep analysis of where users dropped off. The findings changed the product itself, its user experience and design, not only the marketing.',
            ],
          },
        ],
      },
      {
        heading: 'The result',
        blocks: [
          {
            type: 'p',
            text: 'The app has since grown to nearly 30,000 monthly active users. The lesson I bring to every client: measure what is really happening before spending more.',
          },
        ],
      },
    ],
    tools: [],
  },
  {
    // Draft, 6 Dec 2026. Role and project come from Ferhan's own description and her LinkedIn role at
    // Wunderman Thompson (Jul 2019 to Feb 2021). Public Daha Daha results (MMA, WARC, Meta) are from 2022
    // onwards, after Ferhan's time, so they are not used as her results.
    slug: 'coca-cola-daha-daha',
    draft: true,
    draftReason: 'Needs Ferhan to confirm the wording, the dates on Daha Daha and any numbers she can share.',
    client: 'Coca-Cola',
    clientDescription: "Daha Daha, Coca-Cola's loyalty app in Türkiye",
    headline: 'The growth strategy and measurement behind Daha Daha',
    summary:
      "Through Wunderman Thompson, I helped shape the strategy, measurement and feedback loop for Daha Daha, the app Coca-Cola uses to reward its shoppers in Türkiye.",
    cardTitle: 'loyalty app, Türkiye',
    cardText:
      'Strategy, measurement and feedback loops for Daha Daha, through Wunderman Thompson.',
    when: '[TO CONFIRM: years you worked on Daha Daha, within 2019 to 2021]',
    role: 'Digital Strategy Consultant, Wunderman Thompson',
    scope: 'Growth strategy, measurement, user acquisition and retention',
    metrics: [],
    sections: [
      {
        heading: 'The challenge',
        blocks: [
          {
            type: 'p',
            text: "Coca-Cola wanted a direct relationship with its shoppers in Türkiye, not just reach through stores and ads. Daha Daha gives people rewards for entering codes and shopping, so the brand needed to know who joined, who came back and what kept them coming back.",
          },
          { type: 'p', text: '[TO CONFIRM: the main goal while you were on it, for example sign-ups, active members or codes entered.]' },
        ],
      },
      {
        heading: 'What I did',
        blocks: [
          {
            type: 'ul',
            items: [
              'Strategy: built the digital marketing roadmap, with forecasts and targets for every channel.',
              'Measurement: agreed what counts as an active member, and set up how sign-ups, activation and retention were tracked.',
              'Funnel analysis: looked at the whole journey from first ad to code entry, and turned the gaps into tests.',
              'Retention: grouped users by how often and how they used the app, and followed each group over time to see who stayed.',
              'Feedback loop: brought user research and customer feedback back into the product plan, working with the engineering teams.',
              "Agency lead: worked between Coca-Cola and its media and creative agencies, and made sure campaigns met the brand's standard.",
            ],
          },
        ],
      },
      {
        heading: 'The result',
        blocks: [
          { type: 'p', text: '[TO CONFIRM: any number you can share from your time on the project.]' },
        ],
      },
    ],
    tools: [],
  },
  {
    // Draft, 6 Dec 2026. Ferhan: "I was managing the growth and marketing strategy for Buffalo Trace, and
    // localisation". The website rebuild itself was Scene Creative's work (public case study, no results given).
    slug: 'buffalo-trace',
    draft: true,
    draftReason: 'Needs Ferhan to confirm dates, who she worked through, what was localised and any numbers.',
    client: 'Buffalo Trace',
    clientDescription: 'a Kentucky bourbon distillery, part of Sazerac',
    headline: 'Bringing an American bourbon to German drinkers',
    summary:
      'I managed the growth and marketing strategy for Buffalo Trace in Germany, including localising the brand for German drinkers and relaunching its German website.',
    cardTitle: 'bourbon brand, Germany',
    cardText: 'Growth and marketing strategy, localisation and a website relaunch for the German market.',
    when: '[TO CONFIRM: year(s)]',
    role: 'Growth and marketing strategy lead [TO CONFIRM: your title, and whether you worked through Sazerac or an agency]',
    scope: 'Growth and marketing strategy, localisation, website relaunch',
    metrics: [],
    sections: [
      {
        heading: 'The challenge',
        blocks: [
          {
            type: 'p',
            text: "Buffalo Trace has a long history in the US, but German drinkers don't share that context. The brand needed to make sense in German, and its German website was slow and hard to find your way around, which made it harder to discover the products, the story and the distillery tours.",
          },
        ],
      },
      {
        heading: 'What I did',
        blocks: [
          {
            type: 'ul',
            items: [
              'Strategy: set the growth and marketing plan for the German market, including which channels to use and what to measure.',
              'Localisation: adapted the brand story, product pages and campaigns for German drinkers, so it read as written for them rather than translated. [TO CONFIRM: what exactly was localised]',
              'Website relaunch: worked with Scene Creative, who rebuilt buffalotrace.de in 14 days with clearer navigation, faster pages and a mobile-friendly design.',
              '[TO CONFIRM: anything else, for example social, retail partners, events or paid media]',
            ],
          },
        ],
      },
      {
        heading: 'The result',
        blocks: [{ type: 'p', text: '[TO CONFIRM: any number you can share, for example traffic, enquiries, tour bookings or sales.]' }],
      },
    ],
    tools: [],
    sources: [{ label: 'Scene Creative: Buffalo Trace website case study', url: 'https://www.scenecreative.io/buffalo-trace-case-study' }],
  },
];

// Not part of the current site map. Kept here so the text isn't lost.
export const archivedCaseStudies: CaseStudy[] = [
  {
    slug: 'brenton-way',
    draft: true,
    draftReason: 'Has placeholders, and is not in the 6 Dec 2026 site map.',
    client: 'Brenton Way',
    clientDescription: 'a [US] growth and performance agency',
    headline: '+20% [client / customer] retention for US consumer and DTC brands',
    summary:
      "Funnel analytics, forecasting and executive dashboards for a US growth agency's consumer accounts.",
    cardTitle: '+20% [client / customer] retention for US consumer and DTC brands',
    cardText:
      "Funnel analytics, forecasting and executive dashboards for a US growth agency's consumer accounts.",
    when: '2024 to 2025',
    role: 'Strategic Account Manager, Growth Analytics',
    metrics: [{ value: '+20%', label: '[client / customer] retention' }],
    sections: [
      {
        heading: 'Context',
        blocks: [
          {
            type: 'p',
            text: 'Brenton Way is a [US] growth and performance agency. From July 2024 to July 2025 I led growth analytics for its consumer and DTC accounts, across web, app, CRM and paid acquisition.',
          },
        ],
      },
      { heading: 'The problem', blocks: [{ type: 'p', text: '[to fill]' }] },
      {
        heading: 'What I did',
        blocks: [
          {
            type: 'ul',
            items: [
              'One view of the journey: mapped customer journeys in Amplitude, Mixpanel and AppsFlyer to find where buyers dropped off between first visit, first purchase and repeat purchase.',
              'Forecasts and dashboards: built KPI forecasting frameworks and executive dashboards, so budget decisions used cost per acquisition and later conversion, not platform metrics.',
              'Moved spend to what paid back: allocated budget across channels by downstream results, cutting channels that looked cheap but brought customers who never returned.',
            ],
          },
        ],
      },
      {
        heading: 'The result',
        blocks: [{ type: 'p', text: '+20% [client / customer] retention. [second number if I have one]' }],
      },
      {
        heading: 'What this means for you',
        blocks: [
          { type: 'p', text: "If you spend on ads but can't see which customers come back, this is the work." },
        ],
      },
    ],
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

// Shared site details, used by the homepage and the case study pages.
export const SITE_URL = 'https://ferhansahin.com';
export const CONTACT_EMAIL = 'ferhanthenomad@gmail.com';
export const CONTACT_PHONE = '+351 93828 4428';
export const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/ferhansahin/';
export const CONTACT_WHATSAPP = 'http://wa.me/351938284428';
export const CALENDLY_URL = 'https://calendly.com/ferhanthenomad/30min';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Brand groups shown on the homepage, by market (agreed with Ferhan, 6 Dec 2026).
// A shortlist: the rest are covered by "80+ startups, agencies and founder-led brands".
export const BRAND_GROUPS: { label: string; brands: string[] }[] = [
  {
    label: 'Global brands',
    brands: [
      'Coca-Cola', 'Sanofi', 'Pfizer', 'Peugeot', 'Renault', 'HP', 'Autodesk', "Levi's",
      'Calvin Klein', 'Ferrero', 'Heinz', 'Sazerac', 'Wall Street English', 'Leica',
    ],
  },
  {
    label: 'UK and EU',
    brands: ['Uni Compare', 'Vana Health', 'Trip to Japan', 'Bathshack', 'StudioSpares', 'Ackroyd Legal', 'izisend'],
  },
  {
    label: 'US',
    brands: [
      'Crawler', 'Amberen', 'DermaActiva', 'Equilter', 'Quartz Organics', 'Allure Strands',
      'Hair with a Cause', 'Sod Farm',
    ],
  },
  {
    label: 'Türkiye and MENA',
    brands: ['Kahve Dünyası', 'Sütaş', 'Paşabahçe', 'Vakıfbank', 'MNG Kargo', 'Petrol Ofisi', 'Harmani Medikal'],
  },
  {
    label: 'India and APAC',
    brands: ['WayCool Foods', 'Vidiem', 'Kamachi Steel Bars', 'Sarva Yoga Centres', 'Tuti Patriots'],
  },
];

// From LinkedIn recommendations (6 Dec 2026 brief). Short excerpts, wording unchanged.
// Before going live: let each person know they'll appear on the site.
// The section only shows once there are at least two.
export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
  company: string;
  relation?: string;
}[] = [
  {
    quote:
      'She built multiple MarTech integrations and success-metric frameworks for our accounts, which consistently made complex workflows feel simple and well-organized.',
    name: 'Laura Fallani',
    role: 'Senior Advisor',
    company: 'OSMOS',
    relation: 'client',
  },
  {
    quote:
      "She was pivotal in working with our paid social team to drive forward award nominated activity for a [client's] peak campaign in 2023.",
    name: 'Caroline Constable',
    role: 'Head of Client Services',
    company: '360 OM',
    relation: 'managed Ferhan directly',
  },
  {
    quote:
      'There is no one better than Ferhan for Martech optimizations and setting up analytics backends.',
    name: 'Spencer Tahil',
    role: 'Fractional Head of RevOps and GTM Systems Architect',
    company: 'Growth Alliance',
  },
  {
    quote: 'Always impressed by her ability to combine execution with community growth.',
    name: 'Luc Guimberteau',
    role: 'COO',
    company: 'AI Builders',
  },
];

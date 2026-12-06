// Shared site details, used by the homepage and the case study pages.
export const SITE_URL = 'https://ferhansahin.com';
export const CONTACT_EMAIL = 'ferhanthenomad@gmail.com';
export const CONTACT_PHONE = '+351 93828 4428';
export const CONTACT_LINKEDIN = 'https://www.linkedin.com/in/ferhansahin/';
export const CONTACT_WHATSAPP = 'http://wa.me/351938284428';
export const CALENDLY_URL = 'https://calendly.com/ferhanthenomad/30min';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Brand groups shown on the homepage, by type of client (Ferhan, 6 Dec 2026).
// A shortlist: the rest are covered by "80+ startups, agencies and founder-led brands".
export const BRAND_GROUPS: { label: string; brands: string[] }[] = [
  {
    label: 'Global brands, agency side',
    brands: [
      'Coca-Cola', 'Sanofi', 'Pfizer', 'Timberland', 'Peugeot', 'Renault', 'HP', 'Autodesk',
      "Levi's", 'Dockers', 'Calvin Klein', 'Ferrero', 'Heinz', 'Sazerac', 'Wall Street English',
    ],
  },
  {
    label: 'Startups and consumer apps',
    brands: [
      'Uni Compare', 'Crawler', 'Vana Health', 'Trip to Japan', 'izisend', 'EzFill', 'Leica', 'Vexo',
      'Malibu Financial',
    ],
  },
  {
    label: 'Consumer and DTC brands',
    brands: ['Amberen', 'DermaActiva', 'Equilter', 'Quartz Organics', 'Bathshack', 'StudioSpares', 'Vidiem'],
  },
  {
    label: 'B2B and technology',
    brands: ['Nebim', 'Solita', 'Genesys', 'Otokar', 'WayCool Foods', 'Kamachi Steel Bars'],
  },
  {
    label: 'Türkiye',
    brands: [
      'Kahve Dünyası', 'Sütaş', 'Uludağ', 'Şölen', 'Yargıcı', 'Paşabahçe', 'Petrol Ofisi',
      'MNG Kargo', 'Vakıfbank', 'Odeabank', 'NN Hayat', 'Harmani Medikal',
    ],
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

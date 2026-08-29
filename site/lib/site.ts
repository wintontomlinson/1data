export const siteConfig = {
  name: '1Data',
  tagline: 'Enterprise Cloud Infrastructure',
  title: '1Data — Enterprise Cloud Infrastructure',
  description:
    '1Data is the enterprise cloud platform for running apps, workloads, and data with built-in observability, security, and global scale. Ship in minutes, stay compliant by default.',
  url: 'https://1data.vercel.app',
  salesEmail: 'sales@1data.io',
  supportEmail: 'support@1data.io',
  responseTime: 'We typically respond within 1 business day.',
  twitter: '@1data',
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

/** Shown in the header and mirrored in the footer's "Product" column. */
export const primaryNav: NavLink[] = [
  { label: 'Product', href: '/#product', description: 'Platform capabilities' },
  { label: 'Pricing', href: '/pricing', description: 'Plans and billing' },
  { label: 'Docs', href: '/docs', description: 'Guides and references' },
  { label: 'Company', href: '/company', description: 'About 1Data' },
  { label: 'Contact', href: '/contact', description: 'Talk to our team' },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/#product' },
      { label: 'Observability', href: '/#features' },
      { label: 'Security & compliance', href: '/docs#security' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'Getting started', href: '/docs#getting-started' },
      { label: 'Environments', href: '/docs#environments' },
      { label: 'Status', href: '/#metrics' },
      { label: 'Changelog', href: '/company#changelog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company' },
      { label: 'Customers', href: '/#testimonials' },
      { label: 'Careers', href: '/company#careers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a demo', href: '/contact?demo=true' },
    ],
  },
];

/** Anchor used by every "Get started" call to action. */
export const GET_STARTED_HREF = '/#get-started';
export const DEMO_HREF = '/contact';

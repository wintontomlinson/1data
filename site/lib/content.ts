import type { IconName } from '@/components/icons';

export type Feature = {
  icon: IconName;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    icon: 'layers',
    title: 'Unified compute & storage',
    description:
      'Containers, jobs, managed Postgres, and object storage behind one control plane. No stitching together five vendors to run a single service.',
  },
  {
    icon: 'activity',
    title: 'Built-in observability',
    description:
      'Logs, metrics, and distributed traces are captured the moment you deploy. Correlate a slow request to the exact release and query that caused it.',
  },
  {
    icon: 'shield',
    title: 'Security & compliance',
    description:
      'SSO/SAML, SCIM provisioning, fine-grained RBAC, and immutable audit logs ship on day one — plus evidence exports your auditors accept.',
  },
  {
    icon: 'scale',
    title: 'Autoscaling & high availability',
    description:
      'Scale to zero or to thousands of instances on request volume or custom metrics. Multi-AZ failover and health-gated rollouts are the default.',
  },
  {
    icon: 'wallet',
    title: 'Cost controls & budgets',
    description:
      'Per-team budgets, spend alerts, and per-service cost attribution. Catch a runaway workload in minutes instead of on next month’s invoice.',
  },
  {
    icon: 'globe',
    title: 'Global regions & low latency',
    description:
      'Deploy to 18 regions across 5 continents with anycast routing and regional data pinning, so users and residency rules are both satisfied.',
  },
];

export type Step = {
  icon: IconName;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    icon: 'branch',
    title: 'Connect your repo or workload',
    description:
      'Link GitHub, GitLab, or push a container image. 1Data detects your framework, builds a reproducible image, and wires up secrets.',
  },
  {
    icon: 'sliders',
    title: 'Configure environments, regions, and scaling',
    description:
      'Declare staging and production, pick regions, set scaling bounds and budgets — in the dashboard or a versioned `1data.yaml`.',
  },
  {
    icon: 'rocket',
    title: 'Deploy and monitor in real time',
    description:
      'Ship with health-gated rollouts and instant rollback, then watch logs, metrics, and traces stream in from the first request.',
  },
];

export type Problem = {
  title: string;
  description: string;
};

export const problems: Problem[] = [
  {
    title: 'Fragmented infrastructure',
    description:
      'Compute in one place, data in another, secrets in a third. Every change means four dashboards and a runbook nobody trusts.',
  },
  {
    title: 'Slow, risky deployments',
    description:
      'Release trains measured in days, manual approvals, and rollbacks that require a senior engineer and a calm voice.',
  },
  {
    title: 'Blind spots and compliance drift',
    description:
      'Telemetry bolted on after an incident, access reviews done in spreadsheets, and audit evidence assembled by hand each quarter.',
  },
];

export const solutions: string[] = [
  'One control plane for compute, data, networking, and secrets — with a single API, CLI, and permissions model.',
  'Health-gated rollouts, preview environments per pull request, and one-click rollback make deploys boring again.',
  'Observability and audit logging are on by default, and compliance evidence exports in a click instead of a quarter.',
];

export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export const metrics: Metric[] = [
  {
    value: '50%',
    label: 'Faster deployments',
    detail: 'Median build-to-production time across teams after migrating to 1Data.',
  },
  {
    value: '99.99%',
    label: 'Uptime SLA',
    detail: 'Multi-AZ by default, with regional failover on Pro and Enterprise plans.',
  },
  {
    value: '20+',
    label: 'Countries',
    detail: 'Engineering teams running production workloads on 1Data today.',
  },
  {
    value: '18',
    label: 'Global regions',
    detail: 'Across 5 continents, with data residency pinning per environment.',
  },
];

/** Placeholder customer names — swap for real logos before launch. */
export const customerLogos: string[] = [
  'Acme Corp',
  'Northwind',
  'Globex',
  'Initech',
  'Umbra Labs',
  'Kestrel',
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'We cut deploy time from 40 minutes to under 6 and haven’t had an unplanned outage in three quarters. The rollback button has genuinely saved us twice.',
    name: 'Dana Whitfield',
    role: 'VP Engineering',
    company: 'Acme Corp',
    initials: 'DW',
  },
  {
    quote:
      'Tracing and logs are wired up before you ask for them. Our mean time to resolution dropped by more than half because nobody has to reproduce anything locally.',
    name: 'Marco Ferreira',
    role: 'Staff SRE',
    company: 'Northwind',
    initials: 'MF',
  },
  {
    quote:
      'SSO, RBAC, and audit logs came out of the box, so our SOC 2 readiness work went from a two-month project to an afternoon of exports.',
    name: 'Priya Raman',
    role: 'Head of Platform',
    company: 'Globex',
    initials: 'PR',
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const homeFaqs: Faq[] = [
  {
    question: 'Is there a free tier?',
    answer:
      'Yes. Every account includes a free developer tier with one environment, 1 vCPU of compute, 5 GB of storage, and 7-day log retention — no credit card required. It is meant for prototypes and evaluation; production workloads should start on Starter or Pro.',
  },
  {
    question: 'How does data residency work?',
    answer:
      'You pin each environment to a region or region group at creation time, and 1Data keeps primary data, backups, and logs inside that boundary. EU, UK, US, and APAC groups are available today, and Enterprise plans can add custom or in-country regions.',
  },
  {
    question: 'Can we bring our own cloud account?',
    answer:
      'Yes, on Enterprise. With BYOC, the 1Data control plane orchestrates workloads that run entirely inside your AWS, GCP, or Azure account, so compute and data stay under your billing, network, and security perimeter.',
  },
  {
    question: 'What is the SLA?',
    answer:
      'Pro includes a 99.9% monthly uptime SLA with service credits. Enterprise starts at 99.99% with multi-region failover, a named support engineer, and custom response-time commitments written into your agreement.',
  },
  {
    question: 'Do you support SSO/SAML?',
    answer:
      'SAML 2.0 and OIDC single sign-on are included on Pro and Enterprise, with SCIM 2.0 for automated user and group provisioning. Okta, Entra ID, Google Workspace, and JumpCloud are supported out of the box, plus any standards-compliant IdP.',
  },
  {
    question: 'How do you handle security and compliance?',
    answer:
      'Data is encrypted in transit with TLS 1.3 and at rest with AES-256, secrets are stored in an isolated vault with per-environment scoping, and every privileged action lands in an immutable audit log. We are SOC 2 Type II and ISO 27001 aligned, run annual third-party penetration tests, and offer DPAs with GDPR-compliant sub-processor terms.',
  },
];

export const pricingFaqs: Faq[] = [
  {
    question: 'How does annual billing work?',
    answer:
      'Annual plans are billed upfront and save roughly two months compared to paying monthly. You can switch from monthly to annual at any time; we prorate the remainder of your current period as credit.',
  },
  {
    question: 'What counts as a seat?',
    answer:
      'A seat is any user who can deploy, change configuration, or read logs. Read-only viewers and bot/service accounts used by CI are free on every paid plan.',
  },
  {
    question: 'What happens if we exceed our included resources?',
    answer:
      'Nothing breaks. Additional compute, storage, and egress bill at published on-demand rates, and you will see a projection in the dashboard before the invoice closes. Budgets can alert or hard-cap non-production environments.',
  },
  {
    question: 'Can we change or cancel plans at any time?',
    answer:
      'Yes. Upgrades apply immediately with proration, downgrades take effect at the start of the next billing period, and monthly plans can be cancelled at any time from the billing settings.',
  },
  {
    question: 'Do you offer startup, education, or nonprofit discounts?',
    answer:
      'We do. Eligible early-stage startups get 12 months of Pro at a significant discount, and we offer reduced pricing for accredited educational institutions and registered nonprofits. Email sales to apply.',
  },
  {
    question: 'Which payment methods and terms do you support?',
    answer:
      'All major credit cards and ACH are supported self-serve. Enterprise agreements can be invoiced with NET-30 terms, purchase orders, and procurement or security review support.',
  },
];

export type Plan = {
  id: string;
  name: string;
  audience: string;
  monthly: number | null;
  yearly: number | null;
  priceNote: string;
  cta: { label: string; href: string };
  featured?: boolean;
  highlights: string[];
  featuresTitle: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For small teams and trials',
    monthly: 29,
    yearly: 24,
    priceNote: 'per month, billed to one workspace',
    cta: { label: 'Get started', href: '/#get-started' },
    highlights: ['Single region', '2 environments', 'Email support'],
    featuresTitle: 'Includes',
    features: [
      'Up to 5 seats',
      '2 environments (staging + production)',
      '4 vCPU / 8 GB pooled compute',
      '50 GB storage, 200 GB egress',
      'Single region of your choice',
      '7-day log and metric retention',
      'Email support, next business day',
      'Community Slack access',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For growing engineering teams',
    monthly: 99,
    yearly: 82,
    priceNote: 'per month, billed to one workspace',
    cta: { label: 'Get started', href: '/#get-started' },
    featured: true,
    highlights: ['Multiple regions', 'SSO/SAML included', '99.9% uptime SLA'],
    featuresTitle: 'Everything in Starter, plus',
    features: [
      'Up to 25 seats, unlimited viewers',
      'Unlimited environments and PR previews',
      '32 vCPU / 64 GB pooled compute',
      '1 TB storage, 5 TB egress',
      'Multi-region deploys with failover',
      'SSO/SAML, SCIM provisioning, and RBAC',
      '30-day retention with full trace sampling',
      'Budgets, spend alerts, cost attribution',
      'Priority support with 4-hour first response',
      '99.9% uptime SLA with service credits',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For regulated and large-scale platforms',
    monthly: null,
    yearly: null,
    priceNote: 'Custom pricing, billed annually',
    cta: { label: 'Contact sales', href: '/contact' },
    highlights: ['BYOC & on-prem', 'Custom SLAs', 'Dedicated support'],
    featuresTitle: 'Everything in Pro, plus',
    features: [
      'Unlimited seats and workspaces',
      'Custom SLAs from 99.99%, with credits',
      'BYOC on AWS, GCP, Azure, or on-prem',
      'Custom and in-country regions',
      'Immutable audit logs with SIEM streaming',
      'Customer-managed encryption keys (BYOK)',
      'Private networking, VPC peering, PrivateLink',
      'Dedicated support engineer and Slack channel',
      'Security review, DPA, and procurement support',
      'Annual architecture and cost reviews',
    ],
  },
];

export type ComparisonRow = {
  label: string;
  starter: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
};

export type ComparisonGroup = {
  title: string;
  rows: ComparisonRow[];
};

export const comparison: ComparisonGroup[] = [
  {
    title: 'Platform',
    rows: [
      { label: 'Seats included', starter: '5', pro: '25', enterprise: 'Unlimited' },
      { label: 'Environments', starter: '2', pro: 'Unlimited', enterprise: 'Unlimited' },
      { label: 'Pooled compute', starter: '4 vCPU / 8 GB', pro: '32 vCPU / 64 GB', enterprise: 'Custom' },
      { label: 'Regions', starter: '1', pro: 'Multi-region', enterprise: 'Custom / in-country' },
      { label: 'PR preview environments', starter: false, pro: true, enterprise: true },
      { label: 'Bring your own cloud (BYOC)', starter: false, pro: false, enterprise: true },
    ],
  },
  {
    title: 'Observability',
    rows: [
      { label: 'Logs, metrics, traces', starter: true, pro: true, enterprise: true },
      { label: 'Retention', starter: '7 days', pro: '30 days', enterprise: 'Up to 13 months' },
      { label: 'Custom dashboards & alerts', starter: '3 dashboards', pro: 'Unlimited', enterprise: 'Unlimited' },
      { label: 'SIEM / OTLP export', starter: false, pro: 'OTLP', enterprise: 'OTLP + SIEM streaming' },
    ],
  },
  {
    title: 'Security & governance',
    rows: [
      { label: 'RBAC', starter: 'Basic roles', pro: 'Fine-grained', enterprise: 'Fine-grained + custom' },
      { label: 'SSO/SAML & SCIM', starter: false, pro: true, enterprise: true },
      { label: 'Audit logs', starter: '30 days', pro: '1 year', enterprise: 'Immutable, custom retention' },
      { label: 'Customer-managed keys', starter: false, pro: false, enterprise: true },
      { label: 'Uptime SLA', starter: 'Best effort', pro: '99.9%', enterprise: 'From 99.99%' },
    ],
  },
  {
    title: 'Support',
    rows: [
      { label: 'Channel', starter: 'Email', pro: 'Priority email + Slack', enterprise: 'Dedicated engineer' },
      { label: 'First response', starter: 'Next business day', pro: '4 hours', enterprise: 'Custom, 24/7 available' },
      { label: 'Onboarding & migration', starter: 'Self-serve guides', pro: 'Guided onboarding', enterprise: 'White-glove migration' },
    ],
  },
];

export const trustSignals: string[] = ['SOC 2-ready', 'SSO/SAML', 'Global regions'];

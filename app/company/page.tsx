import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section, SectionHeader } from '@/components/ui/Section';
import { LogoCloud } from '@/components/LogoCloud';
import { customerLogos, metrics } from '@/lib/content';
import { GET_STARTED_HREF, siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Company',
  description:
    'Who we are, what we believe about infrastructure, and how to reach us. 1Data builds enterprise cloud infrastructure for teams in 20+ countries.',
  alternates: { canonical: '/company' },
  openGraph: {
    title: 'Company · 1Data',
    description: 'The team building enterprise cloud infrastructure that gets out of the way.',
    url: '/company',
  },
};

const principles = [
  {
    title: 'Defaults are the product',
    description:
      'Anything you have to remember to turn on will eventually be off in production. Observability, encryption, and audit logging ship enabled.',
  },
  {
    title: 'Boring deploys, on purpose',
    description:
      'Shipping should be the least interesting part of your week. Health gates, previews, and instant rollback are table stakes, not add-ons.',
  },
  {
    title: 'No pricing games',
    description:
      'Published rates, free viewers and CI accounts, and spend projections before the invoice closes. If you should stay on your current stack, we will say so.',
  },
];

const changelog = [
  { date: 'August 2026', title: 'Three new APAC regions with in-country residency pinning' },
  { date: 'July 2026', title: 'SLO burn-rate alerting and OTLP export on all paid plans' },
  { date: 'June 2026', title: 'BYOC general availability on AWS, GCP, and Azure' },
  { date: 'May 2026', title: 'Per-service cost attribution and hard budget caps' },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="We build the platform we wanted as infrastructure engineers"
        description="1Data started after one too many quarters spent gluing together compute, telemetry, and compliance tooling instead of shipping product. Today teams in more than 20 countries run production on it."
      />

      <Section aria-labelledby="principles-heading">
        <SectionHeader
          eyebrow="How we think"
          headingId="principles-heading"
          title="Three principles behind every decision"
        />
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.title}>
              <Card padding="lg" className="flex h-full flex-col gap-3">
                <h3 className="text-lg">{principle.title}</h3>
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                  {principle.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="subtle" bordered aria-labelledby="by-the-numbers-heading">
        <SectionHeader
          eyebrow="By the numbers"
          headingId="by-the-numbers-heading"
          title="Where we are today"
        />
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1.5 border-l border-line pl-5">
              <dt className="order-2 text-sm font-semibold text-ink">{metric.label}</dt>
              <dd className="order-1 text-3xl font-semibold tracking-tight text-brand-700">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
        <LogoCloud
          logos={customerLogos}
          label="Some of the teams we work with"
          className="mt-14 border-t border-line pt-12"
        />
      </Section>

      <Section id="changelog" bordered aria-labelledby="changelog-heading">
        <SectionHeader
          eyebrow="Changelog"
          headingId="changelog-heading"
          title="Recently shipped"
          description="A short selection. The full changelog lives in the product console."
        />
        <ol className="mx-auto mt-10 flex max-w-3xl flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {changelog.map((entry) => (
            <li key={entry.title} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6 sm:px-6">
              <span className="shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted sm:w-32 sm:pt-0.5">
                {entry.date}
              </span>
              <span className="text-pretty text-[0.9375rem] text-ink">{entry.title}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="careers" tone="subtle" bordered aria-labelledby="careers-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
              Careers
            </span>
            <h2 id="careers-heading" className="text-3xl sm:text-display-sm">
              We hire people who have carried a pager
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-ink-soft">
              Remote-first across EU and North America, with a strong bias toward engineers who have
              operated production systems at scale. Open roles are posted in the console and shared
              on request.
            </p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row">
              <Button href={`mailto:${siteConfig.salesEmail}`} variant="secondary" blockOnMobile>
                Ask about open roles
              </Button>
              <Button href={GET_STARTED_HREF} blockOnMobile>
                Try the platform
              </Button>
            </div>
          </div>

          <div className="grid gap-5" id="privacy">
            <Card padding="lg" className="flex flex-col gap-2">
              <h3 className="text-lg">Privacy</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                We process customer data only to operate the platform, never to train models or
                enrich marketing lists. Sub-processors are published and versioned, and DPAs are
                available on request.
              </p>
            </Card>
            <Card padding="lg" className="flex flex-col gap-2" id="terms">
              <h3 className="text-lg">Terms</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                Standard terms cover self-serve plans. Enterprise agreements can be negotiated,
                including custom SLAs, security addenda, and procurement paperwork.
              </p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

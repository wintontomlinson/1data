import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { FaqList } from '@/components/Faq';
import { Button } from '@/components/ui/Button';
import { Section, SectionHeader } from '@/components/ui/Section';
import { ComparisonTable } from '@/components/pricing/ComparisonTable';
import { PricingPlans } from '@/components/pricing/PricingPlans';
import { CheckIcon } from '@/components/icons';
import { pricingFaqs } from '@/lib/content';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent pricing for 1Data. Start free, scale to Starter at $29/month or Pro at $99/month, and talk to us about Enterprise BYOC, custom SLAs, and dedicated support.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing · 1Data',
    description:
      'Starter, Pro, and Enterprise plans for enterprise cloud infrastructure — with monthly or annual billing.',
    url: '/pricing',
  },
};

const guarantees = [
  'No charges for read-only viewers or CI service accounts',
  'Switch or cancel monthly plans at any time',
  'Spend alerts and budgets on every paid plan',
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pricing that tracks your workloads, not your headcount"
        description="Every plan includes the full platform — compute, storage, observability, and audit logging. You choose the scale, regions, and support level."
      >
        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-muted">
          {guarantees.map((guarantee) => (
            <li key={guarantee} className="flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.2} />
              {guarantee}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section size="md" aria-labelledby="plans-heading">
        <h2 id="plans-heading" className="sr-only">
          Plans
        </h2>
        <PricingPlans />
        <p className="mt-8 text-center text-sm text-ink-muted">
          Prices in USD, excluding tax. Additional compute, storage, and egress bill at published
          on-demand rates.
        </p>
      </Section>

      <Section tone="subtle" bordered aria-labelledby="compare-heading">
        <SectionHeader
          eyebrow="Compare"
          headingId="compare-heading"
          title="Every plan, side by side"
          description="A full breakdown of limits, observability retention, governance controls, and support commitments."
        />
        <div className="mt-10">
          <ComparisonTable />
        </div>
      </Section>

      <Section bordered aria-labelledby="pricing-faq-heading">
        <SectionHeader
          eyebrow="Billing FAQ"
          headingId="pricing-faq-heading"
          title="Pricing and billing questions"
          description="Procurement, seats, overages, and discounts — answered before you get on a call."
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqList items={pricingFaqs} idPrefix="pricing-faq" />
        </div>
      </Section>

      <Section tone="subtle" bordered size="sm">
        <div className="flex flex-col items-center gap-5 text-center">
          <h2 className="text-3xl sm:text-display-sm">Not sure which plan fits?</h2>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
            Send us your current architecture and monthly cloud spend. We&apos;ll model the
            equivalent 1Data footprint and tell you honestly if you should stay where you are.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg" blockOnMobile>
              Contact sales
            </Button>
            <Button
              href={`mailto:${siteConfig.salesEmail}`}
              variant="secondary"
              size="lg"
              blockOnMobile
            >
              Email {siteConfig.salesEmail}
            </Button>
          </div>
          <p className="text-sm text-ink-muted">{siteConfig.responseTime}</p>
        </div>
      </Section>
    </>
  );
}

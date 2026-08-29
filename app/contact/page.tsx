import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { CheckIcon, GlobeIcon, MailIcon, ShieldCheckIcon } from '@/components/icons';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Request a demo or talk to the 1Data team about migrations, data residency, BYOC, custom SLAs, and procurement. We typically respond within 1 business day.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact · 1Data',
    description:
      'Request a live demo or ask our solutions engineers about your architecture.',
    url: '/contact',
  },
};

const expectations = [
  'A reply from a solutions engineer, not a form letter',
  'A migration sketch for your current architecture',
  'Straight answers on pricing, limits, and residency',
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about what you need to run"
        description="Tell us about your workloads and we’ll come prepared. Most conversations start with a 30-minute demo mapped to your architecture."
      />

      <Section size="md" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          Contact and demo request
        </h2>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <ContactForm />

          <aside className="flex flex-col gap-5">
            <Card padding="lg" className="flex flex-col gap-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-600">
                <MailIcon className="h-5 w-5" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg">Prefer email?</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                  Reach the sales team directly and skip the form.
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.salesEmail}`}
                className="w-fit rounded font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
              >
                {siteConfig.salesEmail}
              </a>
              <p className="rounded-lg border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-ink-soft">
                {siteConfig.responseTime}
              </p>
            </Card>

            <Card padding="lg" className="flex flex-col gap-4">
              <h3 className="text-lg">What happens next</h3>
              <ul className="flex flex-col gap-2.5">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      strokeWidth={2.2}
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="lg" tone="subtle" className="flex flex-col gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                    Need our SOC 2 report, penetration test summary, or a DPA? Mention it in your
                    message and we&apos;ll share them under NDA.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <GlobeIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                    Teams in 20+ countries. We schedule calls across EU, US, and APAC business
                    hours.
                  </p>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}

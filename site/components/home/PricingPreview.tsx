import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { plans } from '@/lib/content';

export function PricingPreview() {
  return (
    <Section id="pricing-preview" bordered size="sm" aria-labelledby="pricing-preview-heading">
      <div className="rounded-3xl border border-line bg-surface-subtle p-7 shadow-xs sm:p-9 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1.4fr] lg:items-center lg:gap-12">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
              Pricing
            </span>
            <h2 id="pricing-preview-heading" className="text-3xl sm:text-display-sm">
              Simple plans that scale with your workloads
            </h2>
            <p className="text-pretty text-[1.0625rem] leading-relaxed text-ink-soft">
              Start free, move to Starter at $29/month, and unlock multi-region, SSO, and a 99.9%
              SLA on Pro at $99/month. Enterprise is custom, with BYOC and dedicated support.
            </p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/pricing" blockOnMobile>
                View pricing
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="secondary" blockOnMobile>
                Talk to sales
              </Button>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.id}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 shadow-xs"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  <p className="text-2xl font-semibold tracking-tight text-ink">
                    {plan.monthly === null ? 'Custom' : `$${plan.monthly}`}
                    {plan.monthly === null ? null : (
                      <span className="text-sm font-medium text-ink-muted"> /mo</span>
                    )}
                  </p>
                </div>
                <p className="text-sm text-ink-muted">{plan.audience}</p>
                <ul className="flex flex-col gap-1.5 border-t border-line pt-3">
                  {plan.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckIcon
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
                        strokeWidth={2.4}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

import { Badge, Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckIcon, SparkIcon } from '@/components/icons';
import type { Plan } from '@/lib/content';
import { cn } from '@/lib/utils';

export type BillingCycle = 'monthly' | 'yearly';

type PricingCardProps = {
  plan: Plan;
  cycle: BillingCycle;
};

function formatPrice(plan: Plan, cycle: BillingCycle) {
  const amount = cycle === 'monthly' ? plan.monthly : plan.yearly;
  if (amount === null) return null;
  return `$${amount}`;
}

export function PricingCard({ plan, cycle }: PricingCardProps) {
  const price = formatPrice(plan, cycle);
  const isCustom = price === null;

  return (
    <Card
      padding="none"
      className={cn(
        'flex h-full flex-col',
        plan.featured
          ? 'border-brand-200 shadow-lg ring-1 ring-brand-500/15'
          : 'shadow-sm',
      )}
    >
      {plan.featured ? (
        <div className="flex items-center justify-center gap-1.5 rounded-t-2xl bg-brand-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
          <SparkIcon className="h-3.5 w-3.5" />
          Most popular
        </div>
      ) : null}

      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-7">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl">{plan.name}</h3>
          <p className="text-sm text-ink-soft">{plan.audience}</p>
        </div>

        <div className="flex flex-col gap-1.5">
          {isCustom ? (
            <p className="text-display-sm">Contact us</p>
          ) : (
            <p className="flex items-baseline gap-1.5">
              <span className="text-display-sm">{price}</span>
              <span className="text-sm font-medium text-ink-muted">/ month</span>
            </p>
          )}
          <p className="text-sm text-ink-muted">
            {isCustom
              ? plan.priceNote
              : cycle === 'yearly'
                ? 'per month, billed annually'
                : plan.priceNote}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {plan.highlights.map((highlight) => (
            <Badge key={highlight} tone={plan.featured ? 'brand' : 'neutral'}>
              {highlight}
            </Badge>
          ))}
        </div>

        <Button
          href={plan.cta.href}
          variant={plan.featured ? 'primary' : 'secondary'}
          size="md"
          className="w-full"
        >
          {plan.cta.label}
        </Button>

        <div className="flex flex-col gap-3 border-t border-line pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            {plan.featuresTitle}
          </p>
          <ul className="flex flex-col gap-2.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[0.9375rem] text-ink-soft">
                <CheckIcon
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                  strokeWidth={2.2}
                />
                <span className="text-pretty">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

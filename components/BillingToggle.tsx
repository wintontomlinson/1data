'use client';

import { cn } from '@/lib/utils';
import type { BillingCycle } from '@/components/PricingCard';

type BillingToggleProps = {
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
  savingsLabel?: string;
};

const options: { id: BillingCycle; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly' },
];

/**
 * Presentational radiogroup. Purely UI — no billing logic is wired up.
 */
export function BillingToggle({ value, onChange, savingsLabel = 'Save ~2 months' }: BillingToggleProps) {
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
      <div
        role="radiogroup"
        aria-label="Billing period"
        className="inline-flex rounded-xl border border-line bg-surface-subtle p-1 shadow-xs"
      >
        {options.map((option) => {
          const selected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.id)}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition duration-150',
                selected
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-ink-muted hover:text-ink',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span
        className={cn(
          'rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 transition-opacity duration-200',
          value === 'yearly' ? 'opacity-100' : 'opacity-60',
        )}
      >
        {savingsLabel}
      </span>
    </div>
  );
}

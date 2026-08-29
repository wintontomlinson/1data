'use client';

import { useState } from 'react';
import { BillingToggle } from '@/components/BillingToggle';
import { PricingCard, type BillingCycle } from '@/components/PricingCard';
import { plans } from '@/lib/content';

export function PricingPlans() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly');

  return (
    <div className="flex flex-col gap-10">
      <div className="flex justify-center">
        <BillingToggle value={cycle} onChange={setCycle} />
      </div>

      {/* aria-live keeps screen readers informed when prices change. */}
      <p className="sr-only" aria-live="polite">
        Showing {cycle === 'monthly' ? 'monthly' : 'annual'} pricing.
      </p>

      <ul className="grid items-start gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.id} className="h-full">
            <PricingCard plan={plan} cycle={cycle} />
          </li>
        ))}
      </ul>
    </div>
  );
}

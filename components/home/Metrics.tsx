import { Section } from '@/components/ui/Section';
import { LogoCloud } from '@/components/LogoCloud';
import { customerLogos, metrics } from '@/lib/content';

export function Metrics() {
  return (
    <Section id="metrics" bordered aria-labelledby="metrics-heading">
      <h2 id="metrics-heading" className="sr-only">
        Results and customers
      </h2>

      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col gap-2 border-l-2 border-brand-100 pl-5 lg:border-l lg:border-line"
          >
            <dt className="order-2 text-sm font-semibold text-ink">{metric.label}</dt>
            <dd className="order-1 text-display-sm text-brand-700 sm:text-4xl">{metric.value}</dd>
            <dd className="order-3 text-pretty text-sm leading-relaxed text-ink-muted">
              {metric.detail}
            </dd>
          </div>
        ))}
      </dl>

      <LogoCloud logos={customerLogos} className="mt-16 border-t border-line pt-12" />
    </Section>
  );
}

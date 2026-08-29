import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { problems, solutions } from '@/lib/content';

export function ValueProp() {
  return (
    <Section id="product" tone="subtle" aria-labelledby="product-heading">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
            Why teams switch
          </span>
          <h2 id="product-heading" className="text-display-sm sm:text-4xl">
            Your platform shouldn&apos;t be the reason releases slip.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-ink-soft">
            Most teams don&apos;t have an infrastructure problem — they have an integration problem.
            Compute lives in one console, data in another, telemetry in a third, and access reviews
            in a spreadsheet. 1Data collapses that into a single control plane so shipping is a
            routine event instead of a coordinated risk.
          </p>

          <ul className="flex flex-col gap-3">
            {solutions.map((solution) => (
              <li key={solution} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                <span className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                  {solution}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#how-it-works"
            className="inline-flex w-fit items-center gap-1.5 rounded-lg text-[0.9375rem] font-medium text-brand-700 transition-colors hover:text-brand-800"
          >
            See how it works
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <ul className="flex flex-col gap-4">
          {problems.map((problem, index) => (
            <li key={problem.title}>
              <Card padding="lg" className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 font-mono text-sm font-semibold text-brand-300"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg">{problem.title}</h3>
                  <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                    {problem.description}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

import { Section, SectionHeader } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { IconTile } from '@/components/ui/Card';
import { iconMap } from '@/components/icons';
import { steps } from '@/lib/content';
import { GET_STARTED_HREF } from '@/lib/site';

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="subtle" bordered aria-labelledby="how-it-works-heading">
      <SectionHeader
        eyebrow="How it works"
        headingId="how-it-works-heading"
        title="From repository to production in three steps"
        description="No migration project, no platform team required. Most teams have their first service live before the end of the day."
      />

      <ol className="relative mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {/* Connector line, desktop only. */}
        <li
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden border-t border-dashed border-brand-200 lg:block"
        />

        {steps.map((step, index) => {
          const Icon = iconMap[step.icon];
          return (
            <li
              key={step.title}
              className="relative flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-7"
            >
              <div className="flex items-center gap-3">
                <IconTile>
                  <Icon className="h-5 w-5" />
                </IconTile>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-500">
                  Step {index + 1}
                </span>
              </div>
              <h3 className="text-lg">{step.title}</h3>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <p className="text-[0.9375rem] text-ink-soft">
          Prefer infrastructure as code? Everything above is expressible in a versioned{' '}
          <code className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-sm text-ink">
            1data.yaml
          </code>
          .
        </p>
        <Button href={GET_STARTED_HREF} variant="secondary">
          Start your first deploy
        </Button>
      </div>
    </Section>
  );
}

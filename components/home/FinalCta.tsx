import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SignupForm } from '@/components/SignupForm';
import { CheckIcon } from '@/components/icons';
import { trustSignals } from '@/lib/content';

export function FinalCta() {
  return (
    <section
      id="get-started"
      className="relative isolate scroll-mt-24 overflow-hidden bg-ink"
      aria-labelledby="get-started-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl"
      />

      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-5">
            <h2
              id="get-started-heading"
              className="text-balance text-display-sm text-white sm:text-4xl"
            >
              Ship your next release on infrastructure you don&apos;t have to babysit.
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-white/70">
              Create a workspace in under two minutes, or bring your architecture to a 30-minute
              call and we&apos;ll map the migration with you.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
              {trustSignals.map((signal) => (
                <li key={signal} className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-300" strokeWidth={2.2} />
                  {signal}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
            <SignupForm />
            <div className="flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/60">Need procurement, BYOC, or a custom SLA?</p>
              <Button href="/contact" variant="inverseOutline" size="sm">
                Talk to sales
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

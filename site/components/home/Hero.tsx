import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { trustSignals } from '@/lib/content';
import { DEMO_HREF, GET_STARTED_HREF } from '@/lib/site';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-surface">
      {/* Decorative background: dot grid + soft brand wash. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-60 mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-14rem] -z-10 h-[36rem] w-[68rem] -translate-x-1/2 rounded-full bg-brand-100/50 blur-3xl"
      />

      <Container className="pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="flex flex-col items-center gap-6 text-center">
          <a
            href="#product"
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-brand-700 shadow-xs backdrop-blur transition-colors hover:border-brand-300 hover:bg-brand-50 sm:text-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-500" />
            </span>
            18 regions now live, including EU and APAC residency
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>

          <h1 className="max-w-4xl text-display-sm sm:text-display-md lg:text-display-lg">
            Enterprise cloud infrastructure that ships fast.
          </h1>

          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            Run your apps, workloads, and data on one platform built for security, speed, and
            observability. Deploy to any region in minutes, then watch every request, query, and
            dollar in real time.
          </p>

          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button href={GET_STARTED_HREF} size="lg" blockOnMobile>
              Get started
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href={DEMO_HREF} variant="secondary" size="lg" blockOnMobile>
              Book a demo
            </Button>
          </div>

          <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-muted">
            {trustSignals.map((signal) => (
              <li key={signal} className="flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-brand-600" strokeWidth={2.2} />
                {signal}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-14 sm:mt-16">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 -bottom-6 -z-10 h-24 rounded-full bg-brand-500/15 blur-2xl"
          />
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lg">
            <Image
              src="/hero-dashboard.svg"
              alt="1Data console showing deployment health, p95 latency, recent releases, and per-region throughput"
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1280px) 1152px, (min-width: 768px) 90vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

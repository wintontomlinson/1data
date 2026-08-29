import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { primaryNav } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
        404
      </p>
      <h1 className="max-w-2xl text-display-sm sm:text-display-md">
        We couldn&apos;t find that page
      </h1>
      <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
        The link may be out of date. Try one of the pages below, or head back to the homepage.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/" size="lg" blockOnMobile>
          Back to homepage
        </Button>
        <Button href="/docs" variant="secondary" size="lg" blockOnMobile>
          Browse the docs
        </Button>
      </div>

      <nav aria-label="Suggested pages" className="mt-4">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {primaryNav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-brand-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}

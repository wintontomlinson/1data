import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

/** Shared masthead for the inner pages (pricing, docs, contact, company). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = 'center',
  className,
}: PageHeroProps) {
  return (
    <section className={cn('relative isolate overflow-hidden bg-surface-subtle', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-40 mask-fade-b"
      />
      <Container className="py-14 sm:py-16 lg:py-20">
        <div
          className={cn(
            'flex flex-col gap-5',
            align === 'center' ? 'items-center text-center' : 'items-start text-left',
          )}
        >
          {eyebrow ? (
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
              {eyebrow}
            </span>
          ) : null}
          <h1 className={cn('text-display-sm sm:text-display-md', align === 'center' && 'max-w-3xl')}>
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                'text-pretty text-lg leading-relaxed text-ink-soft',
                align === 'center' && 'max-w-2xl',
              )}
            >
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Adds a top hairline to separate stacked sections of the same tone. */
  bordered?: boolean;
  tone?: 'default' | 'subtle' | 'sunken' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  width?: 'default' | 'narrow' | 'wide';
  'aria-labelledby'?: string;
};

const tones = {
  default: 'bg-surface',
  subtle: 'bg-surface-subtle',
  sunken: 'bg-surface-sunken',
  dark: 'bg-ink text-white',
} as const;

const sizes = {
  sm: 'py-12 sm:py-16',
  md: 'py-16 sm:py-20 lg:py-24',
  lg: 'py-20 sm:py-28 lg:py-32',
} as const;

export function Section({
  id,
  children,
  className,
  bordered = false,
  tone = 'default',
  size = 'md',
  width = 'default',
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(tones[tone], sizes[size], bordered && 'border-t border-line', className)}
      {...rest}
    >
      <Container width={width}>{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  headingId?: string;
  as?: 'h1' | 'h2' | 'h3';
  invert?: boolean;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  headingId,
  as: Heading = 'h2',
  invert = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            'text-xs font-semibold uppercase tracking-[0.14em]',
            invert ? 'text-brand-200' : 'text-brand-600',
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <Heading
        id={headingId}
        className={cn(
          'text-display-sm sm:text-4xl',
          align === 'center' && 'max-w-2xl',
          invert && 'text-white',
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'text-pretty text-lg leading-relaxed',
            align === 'center' && 'max-w-2xl',
            invert ? 'text-white/70' : 'text-ink-soft',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

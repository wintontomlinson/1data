import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: 'default' | 'subtle' | 'dark';
  /** Adds a lift + border tint on hover. Use for interactive or linked cards. */
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
};

const tones = {
  default: 'border-line bg-white',
  subtle: 'border-line bg-surface-subtle',
  dark: 'border-white/10 bg-white/[0.04] text-white',
} as const;

const paddings = {
  none: '',
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
} as const;

export function Card({
  as: Tag = 'div',
  children,
  className,
  id,
  tone = 'default',
  interactive = false,
  padding = 'md',
}: CardProps) {
  return (
    <Tag
      id={id}
      className={cn(
        'rounded-2xl border shadow-xs',
        tones[tone],
        paddings[padding],
        interactive &&
          'transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type BadgeProps = {
  children: ReactNode;
  className?: string;
  tone?: 'brand' | 'neutral' | 'inverse';
};

export function Badge({ children, className, tone = 'brand' }: BadgeProps) {
  const tones = {
    brand: 'border-brand-200 bg-brand-50 text-brand-700',
    neutral: 'border-line bg-surface-subtle text-ink-soft',
    inverse: 'border-white/20 bg-white/10 text-white',
  } as const;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

type IconTileProps = {
  children: ReactNode;
  className?: string;
  tone?: 'brand' | 'inverse';
};

/** Square tinted tile that holds a feature/step icon. */
export function IconTile({ children, className, tone = 'brand' }: IconTileProps) {
  return (
    <span
      className={cn(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
        tone === 'brand'
          ? 'border-brand-100 bg-brand-50 text-brand-600'
          : 'border-white/15 bg-white/10 text-brand-200',
        className,
      )}
    >
      {children}
    </span>
  );
}

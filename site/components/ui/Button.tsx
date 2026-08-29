import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'inverseOutline';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition duration-150 disabled:pointer-events-none disabled:opacity-55';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white shadow-brand hover:bg-brand-700 active:bg-brand-800 active:shadow-sm',
  secondary:
    'border border-line bg-white text-ink shadow-xs hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 active:bg-brand-100',
  ghost: 'text-ink-soft hover:bg-surface-sunken hover:text-ink',
  inverse: 'bg-white text-ink shadow-sm hover:bg-brand-50 active:bg-brand-100',
  inverseOutline:
    'border border-white/25 text-white hover:border-white/50 hover:bg-white/10 active:bg-white/15',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-12 px-6 text-base',
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Renders the button at full width on small screens only. */
  blockOnMobile?: boolean;
};

type AnchorProps = SharedProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    'href' | 'className' | 'children'
  >;

type NativeButtonProps = SharedProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<'button'>,
    'className' | 'children'
  >;

export type ButtonProps = AnchorProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className,
    children,
    blockOnMobile = false,
    ...rest
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    blockOnMobile && 'w-full sm:w-auto',
    className,
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...linkProps } = rest;
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);

    if (isExternal) {
      const { prefetch: _prefetch, ...anchorProps } = linkProps as Record<string, unknown>;
      return (
        <a href={href} className={classes} {...(anchorProps as ComponentPropsWithoutRef<'a'>)}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as ComponentPropsWithoutRef<'button'>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  invert?: boolean;
  /** Renders as a plain mark (no link) — useful inside the footer heading. */
  asLink?: boolean;
};

function Mark({ invert }: { invert?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold tracking-tight',
        invert ? 'bg-white text-brand-700' : 'bg-brand-600 text-white shadow-brand',
      )}
    >
      1D
    </span>
  );
}

export function Logo({ className, invert = false, asLink = true }: LogoProps) {
  const content = (
    <>
      <Mark invert={invert} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-[1.0625rem] font-semibold tracking-tight',
            invert ? 'text-white' : 'text-ink',
          )}
        >
          {siteConfig.name}
        </span>
      </span>
    </>
  );

  if (!asLink) {
    return <span className={cn('inline-flex items-center gap-2.5', className)}>{content}</span>;
  }

  return (
    <Link
      href="/"
      className={cn('inline-flex items-center gap-2.5 rounded-lg', className)}
      aria-label={`${siteConfig.name} — ${siteConfig.tagline}, home`}
    >
      {content}
    </Link>
  );
}

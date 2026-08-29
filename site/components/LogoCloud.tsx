import { cn } from '@/lib/utils';

type LogoCloudProps = {
  logos: readonly string[];
  label?: string;
  className?: string;
};

/**
 * Wordmark-style placeholder logos. Replace each <li> with a real SVG or
 * next/image asset when brand approvals land.
 */
export function LogoCloud({ logos, label = 'Trusted by engineering teams at', className }: LogoCloudProps) {
  return (
    <div className={cn('flex flex-col items-center gap-6', className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{label}</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
        {logos.map((logo) => (
          <li
            key={logo}
            className="text-base font-semibold tracking-tight text-ink-muted/80 transition-colors hover:text-ink-soft sm:text-lg"
          >
            {logo}
          </li>
        ))}
      </ul>
    </div>
  );
}

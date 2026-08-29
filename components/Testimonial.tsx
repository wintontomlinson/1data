import { Card } from '@/components/ui/Card';
import type { Testimonial as TestimonialData } from '@/lib/content';

/** Decorative initials avatar — swap for a real photo via next/image when available. */
function Avatar({ initials, name }: { initials: string; name: string }) {
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-100 bg-brand-50 text-sm font-semibold text-brand-700"
      role="img"
      aria-label={`${name} avatar`}
    >
      {initials}
    </span>
  );
}

export function Testimonial({ quote, name, role, company, initials }: TestimonialData) {
  return (
    <Card as="figure" padding="lg" className="flex h-full flex-col justify-between gap-6">
      <blockquote className="text-pretty text-[1.0625rem] leading-relaxed text-ink-soft">
        <span aria-hidden="true" className="mr-0.5 text-brand-500">
          &ldquo;
        </span>
        {quote}
        <span aria-hidden="true" className="text-brand-500">
          &rdquo;
        </span>
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-line pt-5">
        <Avatar initials={initials} name={name} />
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-ink">{name}</span>
          <span className="text-sm text-ink-muted">
            {role}, {company}
          </span>
        </span>
      </figcaption>
    </Card>
  );
}

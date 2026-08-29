import { ChevronDownIcon } from '@/components/icons';
import type { Faq } from '@/lib/content';
import { cn } from '@/lib/utils';

type FaqListProps = {
  items: readonly Faq[];
  className?: string;
  /** Slug prefix so multiple FAQ lists on one page keep unique ids. */
  idPrefix?: string;
};

/**
 * Built on native <details>/<summary>: fully keyboard accessible, works with
 * JavaScript disabled, and adds no client bundle.
 */
export function FaqList({ items, className, idPrefix = 'faq' }: FaqListProps) {
  return (
    <ul className={cn('divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white', className)}>
      {items.map((item, index) => (
        <li key={item.question}>
          <details className="group">
            <summary
              id={`${idPrefix}-${index}`}
              className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface-subtle sm:px-6"
            >
              <h3 className="text-base font-semibold sm:text-[1.0625rem]">{item.question}</h3>
              <ChevronDownIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-open:-rotate-180" />
            </summary>
            <div className="px-5 pb-6 pr-10 text-pretty text-[0.9375rem] leading-relaxed text-ink-soft sm:px-6">
              {item.answer}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

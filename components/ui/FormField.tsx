import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Shared control styling so inputs, selects, and textareas stay consistent. */
export function controlClasses(hasError: boolean, extra?: string) {
  return cn(
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink shadow-xs transition-colors placeholder:text-ink-muted/70',
    hasError
      ? 'border-red-400 hover:border-red-500'
      : 'border-line hover:border-brand-300',
    extra,
  );
}

type FieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

export function Field({ id, label, children, error, hint, required, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-brand-600" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-ink-muted">(optional)</span>
        )}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Wires aria-invalid / aria-describedby consistently for any control. */
export function describedBy(id: string, error?: string, hasHint = false) {
  if (error) return { 'aria-invalid': true as const, 'aria-describedby': `${id}-error` };
  if (hasHint) return { 'aria-describedby': `${id}-hint` };
  return {};
}

'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/**
 * Inline email capture used by the final CTA. There is no backend: submitting
 * validates locally and swaps to a confirmation state.
 */
export function SignupForm({ className }: { className?: string }) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div
        role="status"
        className={cn(
          'flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-4 text-left',
          className,
        )}
      >
        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-700">
          <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.6} />
        </span>
        <p className="text-sm leading-relaxed text-white/85">
          Thanks — check <span className="font-medium text-white">{email}</span> for your workspace
          invite. Nothing to install, and the free developer tier needs no card.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const value = email.trim();

        if (!value) {
          setError('Enter your work email to continue.');
          return;
        }
        if (!EMAIL_PATTERN.test(value)) {
          setError('Enter a valid email address, like you@company.com.');
          return;
        }

        setError(null);
        setSubmitted(true);
      }}
      className={cn('flex flex-col gap-2.5', className)}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={inputId} className="sr-only">
            Work email
          </label>
          <input
            id={inputId}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              'h-12 w-full rounded-lg border bg-white/10 px-4 text-[0.9375rem] text-white placeholder:text-white/45',
              error ? 'border-red-300' : 'border-white/25 hover:border-white/40',
            )}
          />
        </div>
        <Button type="submit" variant="inverse" size="lg">
          Get started
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-200">
          {error}
        </p>
      ) : (
        <p className="text-sm text-white/55">Free developer tier. No credit card required.</p>
      )}
    </form>
  );
}

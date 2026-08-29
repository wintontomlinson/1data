'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { controlClasses, describedBy, Field } from '@/components/ui/FormField';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { siteConfig } from '@/lib/site';

const TEAM_SIZES = ['1–9', '10–49', '50–199', '200–999', '1,000+'] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const FREE_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
];

type FormValues = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message: string;
  wantsDemo: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  teamSize: '',
  message: '',
  wantsDemo: false,
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Enter your full name so we know who to reply to.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'That name looks too short — please enter your full name.';
  }

  const email = values.email.trim().toLowerCase();
  if (!email) {
    errors.email = 'Enter your work email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, like you@company.com.';
  } else if (FREE_EMAIL_DOMAINS.includes(email.split('@')[1] ?? '')) {
    errors.email = 'Please use your work email so we can route you to the right team.';
  }

  if (!values.company.trim()) {
    errors.company = 'Tell us which company you work for.';
  }

  if (!values.teamSize) {
    errors.teamSize = 'Select the size of your engineering team.';
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Describe your use case so we can prepare for the call.';
  } else if (message.length < 20) {
    errors.message = `Add a little more detail — ${20 - message.length} more character${
      20 - message.length === 1 ? '' : 's'
    }.`;
  }

  return errors;
}

/** Field order used to focus the first invalid control after a failed submit. */
const FIELD_ORDER: (keyof FormValues)[] = ['name', 'email', 'company', 'teamSize', 'message'];

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  // `/contact?demo=true` (linked from the footer) pre-checks the demo box.
  // Read from location instead of useSearchParams so the page stays static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === 'true') {
      setValues((current) => ({ ...current, wantsDemo: true }));
    }
  }, []);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    // No backend on purpose — swap this for a server action or API route.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitting(false);
    setSubmitted(true);
  }

  // Move focus + viewport to the confirmation once it renders.
  useEffect(() => {
    if (!submitted) return;
    const heading = confirmationRef.current;
    heading?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    heading?.focus({ preventScroll: true });
  }, [submitted]);

  if (submitted) {
    return (
      <Card padding="lg" className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white">
            <CheckIcon className="h-5 w-5" strokeWidth={2.4} />
          </span>
          {/* Focused and scrolled into view on submit so the outcome is never off-screen. */}
          <h2 ref={confirmationRef} tabIndex={-1} className="text-2xl focus:outline-none">
            Request received
          </h2>
        </div>

        <p className="text-pretty leading-relaxed text-ink-soft">
          Thanks, {values.name.split(' ')[0]}. Your request is with our team and a confirmation is on
          its way to <span className="font-medium text-ink">{values.email}</span>.{' '}
          {values.wantsDemo
            ? 'We’ll include a few times for a 30-minute live demo tailored to your stack.'
            : 'If you’d rather see the platform live, just reply and we’ll set up a demo.'}
        </p>

        <dl className="grid gap-3 rounded-xl border border-line bg-surface-subtle p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-ink-muted">Company</dt>
            <dd className="font-medium text-ink">{values.company}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Engineering team size</dt>
            <dd className="font-medium text-ink">{values.teamSize}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Live demo requested</dt>
            <dd className="font-medium text-ink">{values.wantsDemo ? 'Yes' : 'No'}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Expected response</dt>
            <dd className="font-medium text-ink">1 business day</dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
          <Button href="/docs" variant="secondary" blockOnMobile>
            Browse the docs
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setErrors({});
              setSubmitted(false);
            }}
            blockOnMobile
          >
            Send another request
          </Button>
        </div>
      </Card>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Card padding="lg">
      <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl">Talk to our team</h2>
          <p className="text-sm text-ink-soft">
            Fields marked <span className="text-brand-600">*</span> are required.
          </p>
        </div>

        {hasErrors ? (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Please fix the highlighted fields and submit again.
          </p>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full name" required error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              className={controlClasses(Boolean(errors.name))}
              {...describedBy('name', errors.name)}
            />
          </Field>

          <Field id="email" label="Work email" required error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="alex@company.com"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              className={controlClasses(Boolean(errors.email))}
              {...describedBy('email', errors.email)}
            />
          </Field>

          <Field id="company" label="Company" required error={errors.company}>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Acme Corp"
              value={values.company}
              onChange={(event) => update('company', event.target.value)}
              className={controlClasses(Boolean(errors.company))}
              {...describedBy('company', errors.company)}
            />
          </Field>

          <Field id="teamSize" label="Engineering team size" required error={errors.teamSize}>
            <select
              id="teamSize"
              name="teamSize"
              value={values.teamSize}
              onChange={(event) => update('teamSize', event.target.value)}
              className={controlClasses(Boolean(errors.teamSize), 'h-[2.875rem]')}
              {...describedBy('teamSize', errors.teamSize)}
            >
              <option value="">Select team size…</option>
              {TEAM_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} engineers
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          id="message"
          label="What are you looking to run on 1Data?"
          required
          error={errors.message}
          hint="Workloads, regions, compliance requirements, timelines — whatever is useful."
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="We run 30 services on ECS across two AWS accounts and need EU data residency plus SSO before Q4."
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            className={controlClasses(Boolean(errors.message), 'resize-y')}
            {...describedBy('message', errors.message, true)}
          />
        </Field>

        <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-subtle p-4">
          <input
            id="wantsDemo"
            name="wantsDemo"
            type="checkbox"
            checked={values.wantsDemo}
            onChange={(event) => update('wantsDemo', event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-brand-600"
          />
          <label htmlFor="wantsDemo" className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-ink">I&apos;d like a live demo</span>
            <span className="text-sm text-ink-muted">
              A 30-minute walkthrough with a solutions engineer, using your architecture as the
              example.
            </span>
          </label>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">
            By submitting you agree to be contacted about {siteConfig.name}. No newsletter, no
            reselling.
          </p>
          <Button type="submit" size="lg" disabled={submitting} className="shrink-0">
            {submitting ? 'Sending…' : 'Send request'}
            {submitting ? null : <ArrowRightIcon className="h-4 w-4" />}
          </Button>
        </div>
      </form>
    </Card>
  );
}

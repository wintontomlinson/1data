'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRightIcon, CheckIcon, iconMap, SparkIcon } from '@/components/icons';
import { docsSections, type DocsBlock, type DocsSection } from '@/lib/docs';
import { cn } from '@/lib/utils';

function Block({ block }: { block: DocsBlock }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="mt-2 text-lg">{block.text}</h3>;

    case 'paragraph':
      return (
        <p className="text-pretty text-[1.0625rem] leading-relaxed text-ink-soft">{block.text}</p>
      );

    case 'list':
      return (
        <ul className="flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.2} />
              <span className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );

    case 'code':
      return (
        <figure className="overflow-hidden rounded-xl border border-line bg-surface-sunken">
          <figcaption className="border-b border-line bg-white/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
            {block.label}
          </figcaption>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-ink">
            <code>{block.code}</code>
          </pre>
        </figure>
      );

    case 'callout':
      return (
        <aside className="flex gap-3 rounded-xl border border-brand-100 bg-brand-50/70 p-4">
          <SparkIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-brand-900">{block.title}</p>
            <p className="text-pretty text-sm leading-relaxed text-brand-900/75">{block.text}</p>
          </div>
        </aside>
      );

    default:
      return null;
  }
}

function SectionPreview({ section }: { section: DocsSection }) {
  const Icon = iconMap[section.icon];

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-3 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-600">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            {section.readingTime}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl">{section.title}</h2>
        <p className="text-pretty text-lg leading-relaxed text-ink-soft">{section.summary}</p>
      </header>

      <div className="flex flex-col gap-5">
        {section.blocks.map((block, index) => (
          <Block key={`${section.id}-block-${index}`} block={block} />
        ))}
      </div>

      <footer className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-muted">
          This is a preview. The full guide includes runnable examples and API details.
        </p>
        <Button href={`#${section.id}`} variant="secondary" size="sm">
          Read full docs
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </footer>
    </article>
  );
}

export function DocsExplorer() {
  const [activeId, setActiveId] = useState<string>(docsSections[0]!.id);

  // Deep links like /docs#security select the matching section.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (docsSections.some((section) => section.id === hash)) {
        setActiveId(hash);
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const active = docsSections.find((section) => section.id === activeId) ?? docsSections[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <nav aria-label="Documentation sections" className="lg:sticky lg:top-24 lg:self-start">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Sections
        </p>
        <ul className="flex flex-col gap-1">
          {docsSections.map((section) => {
            const isActive = section.id === active.id;
            const Icon = iconMap[section.icon];

            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setActiveId(section.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-800'
                      : 'text-ink-soft hover:bg-surface-sunken hover:text-ink',
                  )}
                >
                  <Icon
                    className={cn('mt-0.5 h-4 w-4 shrink-0', isActive ? 'text-brand-600' : 'text-ink-muted')}
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[0.9375rem] font-medium">{section.title}</span>
                    <span
                      className={cn(
                        'text-xs leading-snug',
                        isActive ? 'text-brand-700/80' : 'text-ink-muted',
                      )}
                    >
                      {section.summary}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8"
        aria-live="polite"
      >
        <SectionPreview section={active} />
      </div>
    </div>
  );
}

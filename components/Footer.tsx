import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { MailIcon } from '@/components/icons';
import { footerNav, siteConfig } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-subtle">
      <div className="mx-auto w-full max-w-container px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-pretty text-sm leading-relaxed text-ink-soft">
              {siteConfig.tagline} for teams that need to ship fast without trading away security,
              reliability, or visibility.
            </p>
            <a
              href={`mailto:${siteConfig.salesEmail}`}
              className="inline-flex w-fit items-center gap-2 rounded-lg text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              <MailIcon className="h-4 w-4" />
              {siteConfig.salesEmail}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {group.title}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="rounded text-sm text-ink-soft transition-colors hover:text-brand-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.name}, Inc. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { label: 'Privacy', href: '/company#privacy' },
              { label: 'Terms', href: '/company#terms' },
              { label: 'Security', href: '/docs#security' },
              { label: 'DPA', href: '/contact' },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="rounded text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

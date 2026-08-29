'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/Button';
import { CloseIcon, MenuIcon } from '@/components/icons';
import { DEMO_HREF, GET_STARTED_HREF, primaryNav } from '@/lib/site';
import { cn } from '@/lib/utils';

function isActive(pathname: string, href: string) {
  const [path] = href.split('#');
  if (!path || path === '/') return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-white/85 backdrop-blur-md transition-colors duration-200 supports-[backdrop-filter]:bg-white/70',
        scrolled ? 'border-line shadow-xs' : 'border-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-3 focus-visible:z-50 focus-visible:rounded-lg focus-visible:bg-brand-600 focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 w-full max-w-container items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition-colors',
                    isActive(pathname, link.href)
                      ? 'text-brand-700'
                      : 'text-ink-soft hover:bg-surface-sunken hover:text-ink',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button href={DEMO_HREF} variant="secondary" size="sm">
            Book a demo
          </Button>
          <Button href={GET_STARTED_HREF} variant="primary" size="sm">
            Get started
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-ink-soft shadow-xs transition-colors hover:text-ink lg:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-container px-4 py-4 sm:px-6">
          <ul className="flex flex-col">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                  className={cn(
                    'flex flex-col gap-0.5 rounded-lg px-3 py-3 transition-colors',
                    isActive(pathname, link.href)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink hover:bg-surface-sunken',
                  )}
                >
                  <span className="text-base font-medium">{link.label}</span>
                  {link.description ? (
                    <span className="text-sm text-ink-muted">{link.description}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            <Button href={DEMO_HREF} variant="secondary" onClick={close} className="w-full">
              Book a demo
            </Button>
            <Button href={GET_STARTED_HREF} variant="primary" onClick={close} className="w-full">
              Get started
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

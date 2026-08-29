import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Button } from '@/components/ui/Button';
import { Card, IconTile } from '@/components/ui/Card';
import { Section, SectionHeader } from '@/components/ui/Section';
import { DocsExplorer } from '@/components/docs/DocsExplorer';
import { ArrowRightIcon, iconMap } from '@/components/icons';
import { docsResources } from '@/lib/docs';
import { GET_STARTED_HREF, siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Docs',
  description:
    'Documentation for 1Data: getting started, deploying your first service, environments, observability, and security and compliance.',
  alternates: { canonical: '/docs' },
  openGraph: {
    title: 'Docs · 1Data',
    description:
      'Guides for deploying, scaling, observing, and securing workloads on 1Data.',
    url: '/docs',
  },
};

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title="Everything you need to run 1Data in production"
        description="Start with the quickstart, then go deep on environments, observability, and the security controls your reviewers will ask about."
      >
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href="#getting-started" blockOnMobile>
            Start the quickstart
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
          <Button href={GET_STARTED_HREF} variant="secondary" blockOnMobile>
            Create a workspace
          </Button>
        </div>
      </PageHero>

      <Section size="md" width="wide" aria-labelledby="docs-explorer-heading">
        <h2 id="docs-explorer-heading" className="sr-only">
          Documentation sections
        </h2>
        <DocsExplorer />
      </Section>

      <Section tone="subtle" bordered aria-labelledby="docs-resources-heading">
        <SectionHeader
          eyebrow="References"
          headingId="docs-resources-heading"
          title="Go deeper"
          description="Complete references for the CLI, the API, and the reference architectures our solutions engineers use."
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {docsResources.map((resource) => {
            const Icon = iconMap[resource.icon];
            return (
              <li key={resource.title}>
                <Card padding="lg" interactive className="flex h-full flex-col gap-4">
                  <IconTile>
                    <Icon className="h-5 w-5" />
                  </IconTile>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg">{resource.title}</h3>
                    <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">
                      {resource.description}
                    </p>
                  </div>
                  <a
                    href="#getting-started"
                    className="mt-auto inline-flex w-fit items-center gap-1.5 rounded text-sm font-medium text-brand-700 hover:text-brand-800"
                  >
                    Read full docs
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </Card>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-line bg-white p-7 text-center shadow-xs sm:p-9">
          <h3 className="text-2xl">Can&apos;t find what you need?</h3>
          <p className="max-w-xl text-pretty leading-relaxed text-ink-soft">
            Our solutions engineers answer architecture and migration questions directly — no
            pre-sales gatekeeping.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" blockOnMobile>
              Ask an engineer
            </Button>
            <Button
              href={`mailto:${siteConfig.supportEmail}`}
              variant="secondary"
              blockOnMobile
            >
              {siteConfig.supportEmail}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

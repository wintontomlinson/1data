import { Section, SectionHeader } from '@/components/ui/Section';
import { FaqList } from '@/components/Faq';
import { homeFaqs } from '@/lib/content';
import { siteConfig } from '@/lib/site';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export function FaqSection() {
  return (
    <Section id="faq" tone="subtle" bordered aria-labelledby="faq-heading">
      <SectionHeader
        eyebrow="FAQ"
        headingId="faq-heading"
        title="Questions we get from platform and security teams"
        description="Still need something specific? Our solutions engineers answer architecture questions directly."
      />

      <div className="mx-auto mt-12 max-w-3xl">
        <FaqList items={homeFaqs} idPrefix="home-faq" />
        <p className="mt-6 text-center text-sm text-ink-muted">
          Something not covered here?{' '}
          <a
            href={`mailto:${siteConfig.salesEmail}`}
            className="rounded font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
          >
            Email {siteConfig.salesEmail}
          </a>
          .
        </p>
      </div>

      <script
        type="application/ld+json"
        // Static, build-time constant derived from lib/content.ts.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </Section>
  );
}

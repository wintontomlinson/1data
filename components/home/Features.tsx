import { FeatureCard } from '@/components/FeatureCard';
import { Section, SectionHeader } from '@/components/ui/Section';
import { features } from '@/lib/content';

export function Features() {
  return (
    <Section id="features" aria-labelledby="features-heading">
      <SectionHeader
        eyebrow="Platform"
        headingId="features-heading"
        title="Everything you need to run production, in one place"
        description="Six capabilities that normally take six vendors and a quarter of integration work. On 1Data they are defaults, not projects."
      />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title}>
            <FeatureCard {...feature} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
